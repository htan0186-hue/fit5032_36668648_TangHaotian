<script setup>
import axios from 'axios'
import { computed, onMounted, ref } from 'vue'

const openWeatherApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY
const city = ref('Clayton, AU')
const weatherData = ref(null)
const loading = ref(false)
const error = ref('')
const locationLabel = ref('Current location')
const source = ref('')

const weatherCodeIcons = {
  0: '01d',
  1: '02d',
  2: '03d',
  3: '04d',
  45: '50d',
  48: '50d',
  51: '09d',
  53: '09d',
  55: '09d',
  61: '10d',
  63: '10d',
  65: '10d',
  71: '13d',
  73: '13d',
  75: '13d',
  80: '09d',
  81: '09d',
  82: '09d',
  95: '11d',
}

const weatherCodeDescriptions = {
  0: 'clear sky',
  1: 'mainly clear',
  2: 'partly cloudy',
  3: 'overcast',
  45: 'fog',
  48: 'depositing rime fog',
  51: 'light drizzle',
  53: 'moderate drizzle',
  55: 'dense drizzle',
  61: 'slight rain',
  63: 'moderate rain',
  65: 'heavy rain',
  71: 'slight snow',
  73: 'moderate snow',
  75: 'heavy snow',
  80: 'slight rain showers',
  81: 'moderate rain showers',
  82: 'violent rain showers',
  95: 'thunderstorm',
}

const temperature = computed(() => {
  return weatherData.value ? Math.round(weatherData.value.temperature) : null
})

const iconUrl = computed(() => {
  return weatherData.value
    ? `https://openweathermap.org/img/wn/${weatherData.value.icon}@2x.png`
    : ''
})

const iconLabel = computed(() => {
  return weatherData.value ? weatherData.value.icon.toUpperCase() : ''
})

const weatherSymbol = computed(() => {
  if (!weatherData.value) {
    return ''
  }

  const icon = weatherData.value.icon

  if (icon.startsWith('01')) return icon.endsWith('n') ? 'Moon' : 'Sun'
  if (icon.startsWith('02') || icon.startsWith('03') || icon.startsWith('04')) return 'Cloud'
  if (icon.startsWith('09') || icon.startsWith('10')) return 'Rain'
  if (icon.startsWith('11')) return 'Storm'
  if (icon.startsWith('13')) return 'Snow'
  if (icon.startsWith('50')) return 'Fog'

  return 'Weather'
})

const normalizeOpenWeatherData = (data) => ({
  name: data.name,
  country: data.sys.country,
  temperature: data.main.temp,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
})

const normalizeOpenMeteoData = (weather, place) => {
  const current = weather.current_weather
  const code = current.weathercode
  const [labelName, labelCountry = ''] = (place.name || '').split(',').map((part) => part.trim())

  return {
    name: labelName,
    country: place.country_code || labelCountry || place.country || '',
    temperature: current.temperature,
    description: weatherCodeDescriptions[code] || `weather code ${code}`,
    icon: weatherCodeIcons[code] || '03d',
  }
}

const fetchOpenWeatherByCoordinates = async (latitude, longitude, label) => {
  const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      lat: latitude,
      lon: longitude,
      appid: openWeatherApiKey,
      units: 'metric',
    },
  })

  weatherData.value = normalizeOpenWeatherData(response.data)
  locationLabel.value = label
  source.value = 'OpenWeather'
}

const fetchOpenWeatherByCity = async (cityName) => {
  const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      q: cityName,
      appid: openWeatherApiKey,
      units: 'metric',
    },
  })

  weatherData.value = normalizeOpenWeatherData(response.data)
  locationLabel.value = cityName
  source.value = 'OpenWeather'
}

const fetchOpenMeteoByCoordinates = async (latitude, longitude, label) => {
  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude,
      longitude,
      current_weather: true,
      timezone: 'auto',
    },
  })

  weatherData.value = normalizeOpenMeteoData(response.data, {
    name: label,
    country_code: '',
  })
  locationLabel.value = label
  source.value = 'Open-Meteo'
}

const fetchOpenMeteoByCity = async (cityName) => {
  const [queryCity, countryHint = ''] = cityName.split(',').map((part) => part.trim())

  if (queryCity.toLowerCase() === 'clayton' && countryHint.toUpperCase() === 'AU') {
    const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: -37.915,
        longitude: 145.1304,
        current_weather: true,
        timezone: 'auto',
      },
    })

    weatherData.value = normalizeOpenMeteoData(weatherResponse.data, {
      name: 'Clayton',
      country_code: 'AU',
    })
    locationLabel.value = cityName
    source.value = 'Open-Meteo'
    return
  }

  const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: {
      name: queryCity,
      count: 10,
      language: 'en',
      format: 'json',
    },
  })

  const results = geoResponse.data.results || []
  const place =
    results.find((result) => {
      return countryHint && result.country_code?.toUpperCase() === countryHint.toUpperCase()
    }) || results[0]

  if (!place) {
    throw new Error(`No weather location found for ${cityName}.`)
  }

  const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: place.latitude,
      longitude: place.longitude,
      current_weather: true,
      timezone: 'auto',
    },
  })

  weatherData.value = normalizeOpenMeteoData(weatherResponse.data, place)
  locationLabel.value = cityName
  source.value = 'Open-Meteo'
}

const fetchByCoordinates = async (latitude, longitude, label) => {
  try {
    await fetchOpenWeatherByCoordinates(latitude, longitude, label)
  } catch {
    await fetchOpenMeteoByCoordinates(latitude, longitude, label)
  }
}

const fetchByCity = async (cityName) => {
  try {
    await fetchOpenWeatherByCity(cityName)
  } catch {
    await fetchOpenMeteoByCity(cityName)
  }
}

const fetchApproximateLocationWeather = async () => {
  const response = await axios.get('https://ipapi.co/json/')

  await fetchByCoordinates(
    response.data.latitude,
    response.data.longitude,
    `${response.data.city}, ${response.data.country_code}`,
  )
}

const fetchCurrentLocationWeather = async () => {
  loading.value = true
  error.value = ''

  try {
    if (!navigator.geolocation) {
      await fetchApproximateLocationWeather()
      return
    }

    await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            await fetchByCoordinates(
              position.coords.latitude,
              position.coords.longitude,
              'Current browser location',
            )
            resolve()
          } catch (err) {
            reject(err)
          }
        },
        async () => {
          try {
            await fetchApproximateLocationWeather()
            resolve()
          } catch (err) {
            reject(err)
          }
        },
        {
          enableHighAccuracy: false,
          timeout: 8000,
          maximumAge: 300000,
        },
      )
    })
  } catch (err) {
    error.value = err.message || 'Unable to load current location weather.'
  } finally {
    loading.value = false
  }
}

const searchByCity = async () => {
  if (!city.value.trim()) {
    error.value = 'Please enter a city name.'
    return
  }

  loading.value = true
  error.value = ''

  try {
    await fetchByCity(city.value.trim())
  } catch (err) {
    error.value = err.message || 'Unable to search weather by city.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchCurrentLocationWeather()
})
</script>

<template>
  <main class="container py-5">
    <p class="text-uppercase text-primary fw-semibold mb-2">FIT5032 Lab 10</p>
    <h1 class="display-5 fw-bold mb-4">Weather App</h1>

    <section class="border rounded-3 p-4 bg-white shadow-sm mb-4">
      <label for="weather-city" class="form-label fw-semibold">Search Weather by City</label>
      <div class="input-group">
        <input
          id="weather-city"
          v-model="city"
          type="text"
          class="form-control"
          placeholder="Enter city name, e.g. Clayton, AU"
          @keyup.enter="searchByCity"
        />
        <button type="button" class="btn btn-primary" @click="searchByCity">
          Search
        </button>
      </div>
      <button
        type="button"
        class="btn btn-outline-secondary mt-3"
        @click="fetchCurrentLocationWeather"
      >
        Current Location Weather
      </button>
    </section>

    <p v-if="loading" class="alert alert-info">Loading weather data...</p>
    <p v-if="error" class="alert alert-danger">{{ error }}</p>

    <section v-if="weatherData" class="border rounded-3 p-4 bg-white shadow-sm">
      <p class="text-muted mb-2">{{ locationLabel }} weather from {{ source }}</p>
      <div class="d-flex align-items-center gap-4 flex-wrap">
        <div class="weather-icon-panel">
          <img :src="iconUrl" alt="Weather Icon" width="96" height="96" />
          <strong>{{ weatherSymbol }}</strong>
          <span>{{ iconLabel }}</span>
        </div>
        <div>
          <h2 class="mb-1">{{ weatherData.name }}, {{ weatherData.country }}</h2>
          <p class="display-6 fw-bold mb-1">{{ temperature }} °C</p>
          <p class="text-capitalize mb-0">{{ weatherData.description }}</p>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.weather-icon-panel {
  align-items: center;
  background: #eef5ff;
  border: 1px solid #d7e7ff;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 128px;
  min-width: 128px;
}

.weather-icon-panel span {
  color: #315f9f;
  font-size: 0.85rem;
  font-weight: 700;
}

.weather-icon-panel strong {
  color: #1f2937;
  font-size: 1rem;
}
</style>
