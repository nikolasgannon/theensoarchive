import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWeatherHeadsUp,
  deriveMainWeatherImpact,
  describeWeatherCode,
  normalizeOpenMeteoForecast,
} from './forecast';

test('describeWeatherCode maps WMO codes to plain everyday labels and icon kinds', () => {
  assert.deepEqual(describeWeatherCode(0), { label: 'Sunny', kind: 'sun' });
  assert.deepEqual(describeWeatherCode(2), { label: 'Partly cloudy', kind: 'partly-cloudy' });
  assert.deepEqual(describeWeatherCode(45), { label: 'Fog', kind: 'fog' });
  assert.deepEqual(describeWeatherCode(63), { label: 'Rain', kind: 'rain' });
  assert.deepEqual(describeWeatherCode(82), { label: 'Heavy rain', kind: 'heavy-rain' });
  assert.deepEqual(describeWeatherCode(95), { label: 'Storms', kind: 'storm' });
  assert.deepEqual(describeWeatherCode(73), { label: 'Snow', kind: 'snow' });
});

test('buildWeatherHeadsUp flags heat, heavy rain or storms, strong wind gusts, and high UV', () => {
  const alerts = buildWeatherHeadsUp(
    {
      tempC: 36,
      feelsLikeC: 38,
      weatherCode: 95,
      condition: 'Storms',
      iconKind: 'storm',
      windKmh: 35,
      windGustKmh: 72,
      rainMm: 12,
    },
    {
      date: '2026-12-09',
      dayLabel: 'Today',
      weatherCode: 95,
      condition: 'Storms',
      iconKind: 'storm',
      tempMaxC: 37,
      tempMinC: 22,
      rainChancePct: 85,
      rainMm: 28,
      windGustMaxKmh: 72,
      uvIndexMax: 9.5,
    },
  );

  assert.deepEqual(
    alerts.map((a) => a.level),
    ['heat', 'rain', 'wind', 'uv'],
  );
  assert.match(alerts[0].title, /37°C/);
  assert.match(alerts[2].title, /72 km\/h/);
});

test('buildWeatherHeadsUp returns empty array for mild calm weather', () => {
  const alerts = buildWeatherHeadsUp(
    {
      tempC: 22,
      feelsLikeC: 22,
      weatherCode: 1,
      condition: 'Mostly sunny',
      iconKind: 'partly-cloudy',
      windKmh: 12,
      windGustKmh: 24,
      rainMm: 0,
    },
    {
      date: '2026-12-09',
      dayLabel: 'Today',
      weatherCode: 1,
      condition: 'Mostly sunny',
      iconKind: 'partly-cloudy',
      tempMaxC: 24,
      tempMinC: 15,
      rainChancePct: 10,
      rainMm: 0,
      windGustMaxKmh: 24,
      uvIndexMax: 5,
    },
  );

  assert.equal(alerts.length, 0);
});

test('normalizeOpenMeteoForecast transforms Open-Meteo JSON into 7-day plain-English forecast', () => {
  const result = normalizeOpenMeteoForecast(
    {
      timezone: 'Australia/Sydney',
      current: {
        temperature_2m: 23.6,
        apparent_temperature: 24.4,
        precipitation: 0,
        weather_code: 2,
        wind_speed_10m: 18.4,
        wind_gusts_10m: 31.2,
      },
      daily: {
        time: [
          '2026-12-08',
          '2026-12-09',
          '2026-12-10',
          '2026-12-11',
          '2026-12-12',
          '2026-12-13',
          '2026-12-14',
        ],
        weather_code: [2, 61, 0, 3, 95, 1, 2],
        temperature_2m_max: [25.2, 21.8, 28.1, 24.0, 35.4, 26.5, 24.9],
        temperature_2m_min: [17.4, 16.1, 18.0, 17.2, 20.5, 18.2, 17.0],
        precipitation_sum: [0, 14.4, 0, 0.5, 24.8, 0, 0],
        precipitation_probability_max: [15, 80, 5, 20, 90, 10, 15],
        wind_gusts_10m_max: [31, 48, 25, 30, 68, 28, 24],
        uv_index_max: [7.2, 4.1, 8.5, 6.0, 7.8, 8.2, 7.4],
      },
    },
    {
      locationLabel: 'Sydney, Australia',
      resolvedPlace: 'Sydney, New South Wales',
      updatedAt: '2026-12-08T11:50:00.000Z',
    },
  );

  assert.equal(result.locationLabel, 'Sydney, Australia');
  assert.equal(result.resolvedPlace, 'Sydney, New South Wales');
  assert.equal(result.current.tempC, 24);
  assert.equal(result.current.condition, 'Partly cloudy');
  assert.equal(result.days.length, 7);
  assert.equal(result.days[0].dayLabel, 'Today');
  assert.equal(result.days[1].dayLabel, 'Tomorrow');
  assert.equal(result.days[2].dayLabel, 'Thu');
  assert.equal(result.days[4].condition, 'Storms');
  assert.match(result.attribution, /Open-Meteo/);
});

test('deriveMainWeatherImpact prioritises active local alerts over weekly forecast', () => {
  const impact = deriveMainWeatherImpact(
    null,
    [
      {
        id: 'gdacs-fire-au',
        title: 'Fire update in Australia',
        source: 'GDACS',
        publishedAt: '2026-12-08T00:00:00.000Z',
        formattedDate: '8 Dec 2026',
        url: 'https://www.gdacs.org/',
        summary: 'Active forest fire activity reported in Australia.',
        body: [],
        scope: 'local',
      },
    ],
    true,
  );
  assert.deepEqual(impact, { label: 'Active fire alert', tone: 'warm' });
});

test('deriveMainWeatherImpact picks 7-day heat, storm, wind, and mild conditions', () => {
  const baseForecast = normalizeOpenMeteoForecast(
    {
      timezone: 'Australia/Sydney',
      current: { temperature_2m: 22, weather_code: 1, wind_speed_10m: 12 },
      daily: {
        time: ['2026-12-08', '2026-12-09'],
        weather_code: [1, 2],
        temperature_2m_max: [24, 25],
        temperature_2m_min: [15, 16],
        precipitation_sum: [0, 2],
        precipitation_probability_max: [10, 20],
        wind_gusts_10m_max: [20, 25],
        uv_index_max: [6, 6],
      },
    },
    { locationLabel: 'Sydney, Australia', resolvedPlace: 'Sydney, New South Wales' },
  );

  assert.deepEqual(deriveMainWeatherImpact(baseForecast, [], true), {
    label: 'Mild conditions ahead',
    tone: 'calm',
  });

  const hotForecast = {
    ...baseForecast,
    days: [{ ...baseForecast.days[0], tempMaxC: 37 }, baseForecast.days[1]],
  };
  assert.deepEqual(deriveMainWeatherImpact(hotForecast, [], true), {
    label: 'Heat risk this week',
    tone: 'warm',
  });

  const stormForecast = {
    ...baseForecast,
    days: [baseForecast.days[0], { ...baseForecast.days[1], weatherCode: 95, rainMm: 30 }],
  };
  assert.deepEqual(deriveMainWeatherImpact(stormForecast, [], true), {
    label: 'Heavy rain & storms ahead',
    tone: 'cool',
  });

  assert.deepEqual(deriveMainWeatherImpact(null, [], false), {
    label: '2026–27 El Niño watch',
    tone: 'warm',
  });
});
