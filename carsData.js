export const BRANDS_META = [
  { name: 'BMW', short: 'BMW', country: 'Германия', defaultGrille: 'kidney' },
  { name: 'Mercedes-Benz', short: 'MB', country: 'Германия', defaultGrille: 'panamericana' },
  { name: 'Porsche', short: 'POR', country: 'Германия', defaultGrille: 'porsche' },
  { name: 'Nissan', short: 'NIS', country: 'Япония', defaultGrille: 'gtr' },
  { name: 'Toyota', short: 'TOY', country: 'Япония', defaultGrille: 'hex' },
  { name: 'Audi', short: 'AUD', country: 'Германия', defaultGrille: 'hex' },
  { name: 'Lamborghini', short: 'LAM', country: 'Италия', defaultGrille: 'lambo' },
  { name: 'Ferrari', short: 'FER', country: 'Италия', defaultGrille: 'ferrari' },
  { name: 'McLaren', short: 'MCL', country: 'Великобритания', defaultGrille: 'mclaren' },
  { name: 'Bugatti', short: 'BUG', country: 'Франция', defaultGrille: 'horseshoe' },
  { name: 'Koenigsegg', short: 'KOE', country: 'Швеция', defaultGrille: 'koenigsegg' },
  { name: 'Aston Martin', short: 'AST', country: 'Великобритания', defaultGrille: 'aston' },
  { name: 'Dodge', short: 'DOD', country: 'США', defaultGrille: 'muscle' },
  { name: 'Ford', short: 'FRD', country: 'США', defaultGrille: 'ford' },
  { name: 'Chevrolet', short: 'CHV', country: 'США', defaultGrille: 'chevy' },
  { name: 'Subaru', short: 'SUB', country: 'Япония', defaultGrille: 'rally' },
  { name: 'Mitsubishi', short: 'MIT', country: 'Япония', defaultGrille: 'rally' },
  { name: 'Mazda', short: 'MAZ', country: 'Япония', defaultGrille: 'modern' },
  { name: 'Honda', short: 'HON', country: 'Япония', defaultGrille: 'gtr' },
  { name: 'Lexus', short: 'LEX', country: 'Япония', defaultGrille: 'spindle' },
  { name: 'Volkswagen', short: 'VW', country: 'Германия', defaultGrille: 'modern' },
  { name: 'Rolls-Royce', short: 'RR', country: 'Великобритания', defaultGrille: 'luxury' },
  { name: 'Bentley', short: 'BEN', country: 'Великобритания', defaultGrille: 'bentley' },
  { name: 'Maserati', short: 'MAS', country: 'Италия', defaultGrille: 'trident' },
  { name: 'Alfa Romeo', short: 'ALF', country: 'Италия', defaultGrille: 'scudetto' },
  { name: 'Jaguar', short: 'JAG', country: 'Великобритания', defaultGrille: 'jaguar' },
  { name: 'Land Rover', short: 'LR', country: 'Великобритания', defaultGrille: 'rover' },
  { name: 'Pagani', short: 'PAG', country: 'Италия', defaultGrille: 'pagani' },
  { name: 'Cadillac', short: 'CAD', country: 'США', defaultGrille: 'cadillac' },
  { name: 'Hyundai / Genesis', short: 'H/G', country: 'Южная Корея', defaultGrille: 'modern' }
];

const BRAND_LOOKUP = Object.fromEntries(BRANDS_META.map((b) => [b.name, b]));

export const BODY_DEFAULTS = {
  hypercar: {
    label: 'Гиперкар',
    length: 4.58,
    width: 2.02,
    height: 1.14,
    wheelbase: 2.72,
    clearance: 0.11,
    wheelRadius: 0.35,
    midEngine: true,
    cabinStart: 0.2,
    cabinEnd: 0.64,
    hoodHeight: 0.64,
    roofHeight: 1.14,
    trunkHeight: 0.78
  },
  coupe: {
    label: 'Купе',
    length: 4.56,
    width: 1.89,
    height: 1.32,
    wheelbase: 2.74,
    clearance: 0.13,
    wheelRadius: 0.34,
    midEngine: false,
    cabinStart: 0.32,
    cabinEnd: 0.74,
    hoodHeight: 0.76,
    roofHeight: 1.32,
    trunkHeight: 0.88
  },
  sedan: {
    label: 'Седан',
    length: 4.92,
    width: 1.9,
    height: 1.43,
    wheelbase: 2.94,
    clearance: 0.15,
    wheelRadius: 0.35,
    midEngine: false,
    cabinStart: 0.28,
    cabinEnd: 0.78,
    hoodHeight: 0.81,
    roofHeight: 1.43,
    trunkHeight: 0.92
  },
  wagon: {
    label: 'Универсал',
    length: 4.94,
    width: 1.92,
    height: 1.46,
    wheelbase: 2.93,
    clearance: 0.15,
    wheelRadius: 0.35,
    midEngine: false,
    cabinStart: 0.27,
    cabinEnd: 0.91,
    hoodHeight: 0.82,
    roofHeight: 1.46,
    trunkHeight: 1.12
  },
  hatchback: {
    label: 'Хэтчбек',
    length: 4.26,
    width: 1.83,
    height: 1.44,
    wheelbase: 2.63,
    clearance: 0.14,
    wheelRadius: 0.33,
    midEngine: false,
    cabinStart: 0.26,
    cabinEnd: 0.9,
    hoodHeight: 0.82,
    roofHeight: 1.44,
    trunkHeight: 1.08
  },
  suv: {
    label: 'Внедорожник',
    length: 4.96,
    width: 1.99,
    height: 1.78,
    wheelbase: 2.96,
    clearance: 0.23,
    wheelRadius: 0.41,
    midEngine: false,
    cabinStart: 0.28,
    cabinEnd: 0.92,
    hoodHeight: 1.06,
    roofHeight: 1.78,
    trunkHeight: 1.38
  }
};

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function defaultWheelForBody(bodyType, hp) {
  if (bodyType === 'suv') return 'offroad';
  if (bodyType === 'hypercar') return 'centerlock';
  if (hp >= 650) return 'forged5';
  if (bodyType === 'hatchback') return 'mesh';
  return 'forged5';
}

function c(
  brand,
  model,
  year,
  bodyType,
  hp,
  zeroTo100,
  topSpeed,
  drivetrain,
  engineType,
  engineLabel,
  redline,
  turbo,
  defaultColor,
  opts = {}
) {
  const brandMeta = BRAND_LOOKUP[brand];
  const base = BODY_DEFAULTS[bodyType];
  const estimatedTorque =
    opts.torque ||
    Math.round((hp * (turbo ? 1.18 : 0.88) * 7000) / Math.max(redline, 5200));

  return {
    id: slugify(brand + '-' + model),
    brand,
    brandShort: brandMeta ? brandMeta.short : brand.slice(0, 3).toUpperCase(),
    country: brandMeta ? brandMeta.country : 'Мир',
    model,
    year,
    bodyType,
    bodyLabel: base.label,
    hp,
    torque: estimatedTorque,
    zeroTo100,
    topSpeed,
    drivetrain,
    engineType,
    engineLabel,
    redline,
    turbo,
    defaultColor,
    caliperColor: opts.caliperColor || (hp >= 600 ? '#e11d48' : '#d97706'),
    grilleType: opts.grilleType || (brandMeta ? brandMeta.defaultGrille : 'hex'),
    wheelStyle: opts.wheelStyle || defaultWheelForBody(bodyType, hp),
    spoiler: opts.spoiler || (bodyType === 'hypercar' ? 'gt' : bodyType === 'coupe' && hp >= 500 ? 'lip' : 'none'),
    exhaustCount: opts.exhaustCount !== undefined ? opts.exhaustCount : engineType === 'ev' ? 0 : 4,
    midEngine: opts.midEngine !== undefined ? opts.midEngine : base.midEngine,
    boxy: Boolean(opts.boxy),
    length: opts.length || base.length,
    width: opts.width || base.width,
    height: opts.height || base.height,
    wheelbase: opts.wheelbase || base.wheelbase,
    clearance: opts.clearance || base.clearance,
    wheelRadius: opts.wheelRadius || base.wheelRadius
  };
}

export const CARS_CATALOG = [
  // 1. BMW (10)
  c('BMW', 'M3 E46', 2004, 'coupe', 343, 5.1, 250, 'RWD', 'i6', '3.2L I6 S54 NA', 8000, false, '#1b499c', { wheelStyle: 'mesh', caliperColor: '#f59e0b', spoiler: 'lip' }),
  c('BMW', 'M3 G80', 2024, 'sedan', 510, 3.5, 290, 'AWD', 'i6', '3.0L I6 Twin-Turbo', 7200, true, '#1c6b48', { wheelStyle: 'forged5', caliperColor: '#dc2626', spoiler: 'lip' }),
  c('BMW', 'M5 F90 CS', 2022, 'sedan', 635, 3.0, 305, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 7200, true, '#3a4236', { wheelStyle: 'mesh', caliperColor: '#b91c1c', spoiler: 'lip' }),
  c('BMW', 'M4 CSL', 2023, 'coupe', 550, 3.7, 307, 'RWD', 'i6', '3.0L I6 Twin-Turbo', 7200, true, '#3c4048', { wheelStyle: 'centerlock', caliperColor: '#ef4444', spoiler: 'ducktail' }),
  c('BMW', 'M8 Competition', 2024, 'coupe', 625, 3.2, 305, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 7200, true, '#151924', { wheelStyle: 'forged5', caliperColor: '#eab308', spoiler: 'lip' }),
  c('BMW', 'X5 M', 2024, 'suv', 625, 3.8, 290, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 7200, true, '#1c355e', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('BMW', 'X6 M', 2024, 'suv', 625, 3.8, 290, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 7200, true, '#7c1d26', { wheelStyle: 'forged5', caliperColor: '#dc2626', spoiler: 'lip' }),
  c('BMW', 'M2 G87', 2024, 'coupe', 480, 4.0, 285, 'RWD', 'i6', '3.0L I6 Twin-Turbo', 7200, true, '#4b9cd3', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('BMW', 'i8', 2020, 'coupe', 374, 4.4, 250, 'AWD', 'ev', '1.5L Hybrid + eDrive', 7000, true, '#e2e8f0', { midEngine: true, wheelStyle: 'turbofan', caliperColor: '#06b6d4', exhaustCount: 2 }),
  c('BMW', 'Z4 M40i', 2024, 'coupe', 340, 4.5, 250, 'RWD', 'i6', '3.0L I6 Turbo', 7000, true, '#9e1b32', { wheelStyle: 'forged5', length: 4.32, height: 1.3 }),

  // 2. Mercedes-Benz (10)
  c('Mercedes-Benz', 'C63 AMG W204', 2012, 'sedan', 457, 4.4, 280, 'RWD', 'v8', '6.2L V8 M156 NA', 7200, false, '#cfd5de', { wheelStyle: 'mesh', caliperColor: '#dc2626' }),
  c('Mercedes-Benz', 'E63 S AMG', 2023, 'sedan', 612, 3.4, 300, 'AWD', 'v8', '4.0L V8 Biturbo', 7000, true, '#252a34', { wheelStyle: 'mesh', caliperColor: '#eab308', spoiler: 'lip' }),
  c('Mercedes-Benz', 'G63 AMG', 2024, 'suv', 585, 4.5, 240, 'AWD', 'v8', '4.0L V8 Biturbo', 6800, true, '#14171c', { boxy: true, wheelStyle: 'offroad', caliperColor: '#dc2626', height: 1.96, exhaustCount: 4 }),
  c('Mercedes-Benz', 'AMG GT Black Series', 2021, 'coupe', 730, 3.2, 325, 'RWD', 'v8', '4.0L V8 Flat-Plane', 7200, true, '#ea580c', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#f59e0b' }),
  c('Mercedes-Benz', 'S63 AMG', 2024, 'sedan', 802, 3.3, 290, 'AWD', 'v8', '4.0L V8 E-Performance', 7000, true, '#0f141e', { length: 5.33, wheelStyle: 'mesh', caliperColor: '#dc2626' }),
  c('Mercedes-Benz', 'CLS 63 AMG', 2017, 'sedan', 585, 3.6, 280, 'AWD', 'v8', '5.5L V8 Biturbo', 6800, true, '#2d3748', { wheelStyle: 'forged5', spoiler: 'lip' }),
  c('Mercedes-Benz', 'SL63', 2024, 'coupe', 585, 3.6, 315, 'AWD', 'v8', '4.0L V8 Biturbo', 7000, true, '#1d4ed8', { wheelStyle: 'mesh', caliperColor: '#facc15' }),
  c('Mercedes-Benz', 'A45 S', 2024, 'hatchback', 421, 3.9, 270, 'AWD', 'i4', '2.0L I4 M139 Turbo', 7200, true, '#eab308', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Mercedes-Benz', 'SLR McLaren', 2007, 'coupe', 626, 3.8, 334, 'RWD', 'v8', '5.4L V8 Supercharged', 7000, true, '#b9c2cf', { wheelStyle: 'turbofan', spoiler: 'lip', exhaustCount: 4 }),
  c('Mercedes-Benz', 'SLS AMG', 2013, 'coupe', 571, 3.8, 317, 'RWD', 'v8', '6.2L V8 M159 NA', 7400, false, '#b91c1c', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),

  // 3. Porsche (10)
  c('Porsche', '911 GT3 RS', 2024, 'coupe', 525, 3.2, 296, 'RWD', 'flat6', '4.0L Flat-6 NA', 9000, false, '#d9dee6', { midEngine: true, wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#eab308', exhaustCount: 2 }),
  c('Porsche', '911 Turbo S', 2024, 'coupe', 650, 2.7, 330, 'AWD', 'flat6', '3.7L Flat-6 Twin-Turbo', 7200, true, '#334155', { midEngine: true, wheelStyle: 'centerlock', spoiler: 'lip' }),
  c('Porsche', 'Taycan Turbo GT', 2025, 'sedan', 1033, 2.2, 305, 'AWD', 'ev', 'Dual-Motor 900V EV', 15000, false, '#6d28d9', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#f59e0b', exhaustCount: 0 }),
  c('Porsche', 'Cayenne Turbo GT', 2024, 'suv', 659, 3.3, 305, 'AWD', 'v8', '4.0L V8 Twin-Turbo', 6800, true, '#475569', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Porsche', 'Panamera Turbo S', 2024, 'sedan', 630, 3.1, 315, 'AWD', 'v8', '4.0L V8 Twin-Turbo', 6800, true, '#7f1d1d', { length: 5.05, wheelStyle: 'mesh' }),
  c('Porsche', '718 Cayman GT4 RS', 2024, 'coupe', 500, 3.4, 315, 'RWD', 'flat6', '4.0L Flat-6 NA', 9000, false, '#0284c7', { midEngine: true, wheelStyle: 'centerlock', spoiler: 'gt', exhaustCount: 2 }),
  c('Porsche', 'Carrera GT', 2005, 'hypercar', 612, 3.9, 330, 'RWD', 'v10', '5.7L V10 NA', 8400, false, '#9ca3af', { wheelStyle: 'centerlock', spoiler: 'lip', caliperColor: '#eab308', exhaustCount: 2 }),
  c('Porsche', '918 Spyder', 2015, 'hypercar', 887, 2.6, 345, 'AWD', 'v8', '4.6L V8 + Hybrid', 9150, false, '#c8d0dc', { wheelStyle: 'forged5', caliperColor: '#84cc16', exhaustCount: 2 }),
  c('Porsche', 'Macan GTS', 2024, 'suv', 440, 4.3, 272, 'AWD', 'v6', '2.9L V6 Twin-Turbo', 6800, true, '#dc2626', { wheelStyle: 'forged5', height: 1.62 }),
  c('Porsche', '911 Targa 4S', 2024, 'coupe', 450, 3.6, 304, 'AWD', 'flat6', '3.0L Flat-6 Twin-Turbo', 7500, true, '#14532d', { midEngine: true, wheelStyle: 'mesh' }),

  // 4. Nissan (10)
  c('Nissan', 'GT-R R35 Nismo', 2024, 'coupe', 600, 2.7, 315, 'AWD', 'v6', '3.8L V6 VR38DETT', 7100, true, '#d4d8df', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Nissan', 'Skyline GT-R R34', 1999, 'coupe', 330, 4.8, 255, 'AWD', 'i6', '2.6L I6 RB26DETT', 8000, true, '#0f4c9c', { boxy: true, wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#d97706', exhaustCount: 2 }),
  c('Nissan', 'Silvia S15', 2001, 'coupe', 250, 5.5, 245, 'RWD', 'i4', '2.0L I4 SR20DET', 7500, true, '#e2e8f0', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 2 }),
  c('Nissan', '350Z', 2006, 'coupe', 300, 5.7, 250, 'RWD', 'v6', '3.5L V6 VQ35DE', 7000, false, '#ea580c', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Nissan', '370Z Nismo', 2020, 'coupe', 350, 5.1, 250, 'RWD', 'v6', '3.7L V6 VQ37VHR', 7500, false, '#b91c1c', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 2 }),
  c('Nissan', '400Z', 2024, 'coupe', 405, 4.3, 250, 'RWD', 'v6', '3.0L V6 VR30DDTT', 7000, true, '#eab308', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Nissan', 'Patrol Nismo', 2024, 'suv', 428, 6.2, 210, 'AWD', 'v8', '5.6L V8 NA', 6200, false, '#f1f5f9', { boxy: true, wheelStyle: 'offroad', length: 5.29, height: 1.94, exhaustCount: 2 }),
  c('Nissan', '180SX', 1996, 'coupe', 205, 6.5, 235, 'RWD', 'i4', '2.0L I4 SR20DET', 7200, true, '#7f1d1d', { boxy: true, wheelStyle: 'dish', spoiler: 'lip', exhaustCount: 2 }),
  c('Nissan', 'Fairlady 240Z', 1971, 'coupe', 151, 8.0, 200, 'RWD', 'i6', '2.4L I6 L24 NA', 7000, false, '#b45309', { wheelStyle: 'dish', length: 4.11, exhaustCount: 2 }),
  c('Nissan', 'Juke-R', 2015, 'suv', 600, 3.0, 275, 'AWD', 'v6', '3.8L V6 VR38DETT', 7000, true, '#18181b', { wheelStyle: 'forged5', spoiler: 'gt', length: 4.14, height: 1.56 }),

  // 5. Toyota (10)
  c('Toyota', 'Supra A80', 1997, 'coupe', 330, 4.6, 250, 'RWD', 'i6', '3.0L I6 2JZ-GTE', 7200, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Toyota', 'GR Supra A90', 2024, 'coupe', 387, 4.1, 250, 'RWD', 'i6', '3.0L I6 B58 Turbo', 7000, true, '#dc2626', { wheelStyle: 'forged5', spoiler: 'ducktail', exhaustCount: 2 }),
  c('Toyota', 'Land Cruiser 300', 2024, 'suv', 415, 6.7, 210, 'AWD', 'v6', '3.5L V6 Twin-Turbo', 6000, true, '#f8fafc', { boxy: true, wheelStyle: 'offroad', height: 1.93, exhaustCount: 2 }),
  c('Toyota', 'Chaser Tourer V JZX100', 1999, 'sedan', 280, 5.4, 240, 'RWD', 'i6', '2.5L I6 1JZ-GTE', 7200, true, '#e2e8f0', { boxy: true, wheelStyle: 'dish', spoiler: 'lip', exhaustCount: 2 }),
  c('Toyota', 'Mark II JZX90', 1995, 'sedan', 280, 5.5, 240, 'RWD', 'i6', '2.5L I6 1JZ-GTE', 7200, true, '#14532d', { boxy: true, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Toyota', 'GR Yaris', 2024, 'hatchback', 280, 5.2, 230, 'AWD', 'i4', '1.6L 3-Cyl Turbo', 7200, true, '#f1f5f9', { wheelStyle: 'mesh', spoiler: 'lip', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Toyota', 'AE86 Trueno', 1986, 'coupe', 130, 8.3, 195, 'RWD', 'i4', '1.6L I4 4A-GEU', 7800, false, '#f8fafc', { boxy: true, wheelStyle: 'dish', length: 4.18, exhaustCount: 2 }),
  c('Toyota', 'GT86', 2020, 'coupe', 205, 7.4, 226, 'RWD', 'i4', '2.0L Flat-4 NA', 7400, false, '#dc2626', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Toyota', 'Celica GT-Four', 1994, 'coupe', 255, 5.8, 245, 'AWD', 'i4', '2.0L I4 3S-GTE', 7200, true, '#f8fafc', { wheelStyle: 'turbofan', spoiler: 'gt', exhaustCount: 2 }),
  c('Toyota', 'Century', 2021, 'sedan', 431, 5.9, 250, 'RWD', 'v8', '5.0L V8 Hybrid', 6600, false, '#090d14', { boxy: true, grilleType: 'luxury', length: 5.33, wheelStyle: 'dish', exhaustCount: 2 }),

  // 6. Audi (10)
  c('Audi', 'RS6 Avant', 2024, 'wagon', 630, 3.4, 305, 'AWD', 'v8', '4.0L V8 TFSI', 6800, true, '#475569', { wheelStyle: 'forged5', caliperColor: '#dc2626', spoiler: 'lip', exhaustCount: 2 }),
  c('Audi', 'RS7 Sportback', 2024, 'sedan', 630, 3.4, 305, 'AWD', 'v8', '4.0L V8 TFSI', 6800, true, '#1e293b', { wheelStyle: 'forged5', caliperColor: '#dc2626', spoiler: 'lip', exhaustCount: 2 }),
  c('Audi', 'R8 V10 Performance', 2023, 'hypercar', 620, 3.1, 331, 'AWD', 'v10', '5.2L V10 FSI NA', 8700, false, '#d97706', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Audi', 'RS3 Sedan', 2024, 'sedan', 400, 3.8, 290, 'AWD', 'i6', '2.5L 5-Cyl TFSI', 7200, true, '#84cc16', { wheelStyle: 'mesh', caliperColor: '#dc2626', spoiler: 'lip' }),
  c('Audi', 'RS Q8', 2024, 'suv', 640, 3.6, 305, 'AWD', 'v8', '4.0L V8 TFSI', 6800, true, '#0f172a', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Audi', 'TT RS', 2023, 'coupe', 400, 3.7, 280, 'AWD', 'i6', '2.5L 5-Cyl TFSI', 7200, true, '#2563eb', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 2 }),
  c('Audi', 'S8', 2024, 'sedan', 571, 3.8, 250, 'AWD', 'v8', '4.0L V8 TFSI', 6800, true, '#1f2937', { length: 5.19, wheelStyle: 'mesh' }),
  c('Audi', 'e-tron GT RS', 2024, 'sedan', 646, 3.3, 250, 'AWD', 'ev', 'Dual-Motor 800V EV', 15000, false, '#64748b', { wheelStyle: 'turbofan', caliperColor: '#dc2626', exhaustCount: 0 }),
  c('Audi', 'Sport Quattro', 1985, 'coupe', 306, 4.9, 250, 'AWD', 'i6', '2.1L 5-Cyl Turbo', 7000, true, '#dc2626', { boxy: true, wheelStyle: 'turbofan', length: 4.16, spoiler: 'lip', exhaustCount: 2 }),
  c('Audi', 'RS4 Avant', 2024, 'wagon', 470, 3.7, 300, 'AWD', 'v6', '2.9L V6 TFSI', 6800, true, '#1e3a8a', { wheelStyle: 'mesh', caliperColor: '#dc2626', exhaustCount: 2 }),

  // 7. Lamborghini (10)
  c('Lamborghini', 'Aventador SVJ', 2021, 'hypercar', 770, 2.8, 350, 'AWD', 'v12', '6.5L V12 NA', 8500, false, '#65a30d', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#84cc16', exhaustCount: 2 }),
  c('Lamborghini', 'Huracan STO', 2023, 'hypercar', 640, 3.0, 310, 'RWD', 'v10', '5.2L V10 NA', 8500, false, '#0284c7', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#ea580c', exhaustCount: 2 }),
  c('Lamborghini', 'Revuelto', 2025, 'hypercar', 1015, 2.5, 350, 'AWD', 'v12', '6.5L V12 Hybrid', 9500, false, '#ea580c', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#ea580c', exhaustCount: 2 }),
  c('Lamborghini', 'Urus Performante', 2024, 'suv', 666, 3.3, 306, 'AWD', 'v8', '4.0L V8 Twin-Turbo', 6800, true, '#eab308', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#eab308' }),
  c('Lamborghini', 'Gallardo Superleggera', 2011, 'hypercar', 570, 3.4, 325, 'AWD', 'v10', '5.2L V10 NA', 8500, false, '#f59e0b', { wheelStyle: 'mesh', spoiler: 'gt' }),
  c('Lamborghini', 'Murcielago SV', 2010, 'hypercar', 670, 3.2, 342, 'AWD', 'v12', '6.5L V12 NA', 8000, false, '#facc15', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 2 }),
  c('Lamborghini', 'Diablo VT', 1999, 'hypercar', 530, 3.9, 330, 'AWD', 'v12', '5.7L V12 NA', 7500, false, '#6d28d9', { boxy: true, wheelStyle: 'dish', spoiler: 'gt' }),
  c('Lamborghini', 'Countach LPI 800-4', 2022, 'hypercar', 814, 2.8, 355, 'AWD', 'v12', '6.5L V12 Hybrid', 8500, false, '#f1f5f9', { boxy: true, wheelStyle: 'dish', spoiler: 'none' }),
  c('Lamborghini', 'Sian FKP 37', 2021, 'hypercar', 819, 2.8, 350, 'AWD', 'v12', '6.5L V12 Supercap', 8500, false, '#4d7c0f', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#eab308' }),
  c('Lamborghini', 'Veneno', 2014, 'hypercar', 750, 2.8, 355, 'AWD', 'v12', '6.5L V12 NA', 8500, false, '#4b5563', { wheelStyle: 'turbofan', spoiler: 'gt', caliperColor: '#dc2626' }),

  // 8. Ferrari (10)
  c('Ferrari', 'LaFerrari', 2015, 'hypercar', 963, 2.6, 352, 'RWD', 'v12', '6.3L V12 HY-KERS', 9250, false, '#dc1414', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#eab308' }),
  c('Ferrari', 'SF90 Stradale', 2024, 'hypercar', 1000, 2.5, 340, 'AWD', 'v8', '4.0L V8 Hybrid', 8000, true, '#b91c1c', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Ferrari', '812 Competizione', 2023, 'coupe', 830, 2.8, 340, 'RWD', 'v12', '6.5L V12 NA', 9500, false, '#475569', { wheelStyle: 'forged5', spoiler: 'ducktail', caliperColor: '#eab308' }),
  c('Ferrari', 'F40', 1989, 'hypercar', 478, 3.8, 324, 'RWD', 'v8', '2.9L V8 Twin-Turbo', 7750, true, '#cc1118', { boxy: true, wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 3 }),
  c('Ferrari', 'Enzo', 2003, 'hypercar', 660, 3.4, 355, 'RWD', 'v12', '6.0L V12 NA', 8200, false, '#d91616', { wheelStyle: 'forged5', spoiler: 'lip' }),
  c('Ferrari', '488 Pista', 2020, 'hypercar', 720, 2.8, 340, 'RWD', 'v8', '3.9L V8 Twin-Turbo', 8000, true, '#e11d48', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Ferrari', 'F8 Tributo', 2023, 'hypercar', 720, 2.9, 340, 'RWD', 'v8', '3.9L V8 Twin-Turbo', 8000, true, '#c8102e', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Ferrari', 'Roma', 2024, 'coupe', 620, 3.4, 320, 'RWD', 'v8', '3.9L V8 Twin-Turbo', 7500, true, '#334155', { wheelStyle: 'forged5', caliperColor: '#eab308' }),
  c('Ferrari', 'Purosangue', 2024, 'suv', 725, 3.3, 310, 'AWD', 'v12', '6.5L V12 NA', 8250, false, '#7f1d1d', { wheelStyle: 'forged5', height: 1.59, caliperColor: '#eab308' }),
  c('Ferrari', '296 GTB', 2024, 'hypercar', 830, 2.9, 330, 'RWD', 'v6', '3.0L V6 Hybrid', 8500, true, '#dc2626', { wheelStyle: 'forged5', exhaustCount: 1 }),

  // 9. McLaren (10)
  c('McLaren', 'P1', 2015, 'hypercar', 916, 2.8, 350, 'RWD', 'v8', '3.8L V8 Hybrid', 8500, true, '#f97316', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#f97316', exhaustCount: 1 }),
  c('McLaren', '765LT', 2021, 'hypercar', 765, 2.8, 330, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 8500, true, '#0284c7', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 4 }),
  c('McLaren', 'Senna', 2019, 'hypercar', 800, 2.8, 340, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 8500, true, '#e2e8f0', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#f97316', exhaustCount: 3 }),
  c('McLaren', '720S', 2023, 'hypercar', 720, 2.9, 341, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 8500, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('McLaren', '570S', 2020, 'hypercar', 570, 3.2, 328, 'RWD', 'v8', '3.8L V8 Twin-Turbo', 8500, true, '#eab308', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('McLaren', 'Artura', 2024, 'hypercar', 700, 3.0, 330, 'RWD', 'v6', '3.0L V6 Hybrid', 8500, true, '#16a34a', { wheelStyle: 'forged5', exhaustCount: 2 }),
  c('McLaren', 'Speedtail', 2020, 'hypercar', 1070, 2.9, 403, 'RWD', 'v8', '4.0L V8 Hybrid', 8500, true, '#94a3b8', { length: 5.14, wheelStyle: 'turbofan', spoiler: 'none', exhaustCount: 2 }),
  c('McLaren', '600LT', 2020, 'hypercar', 600, 2.9, 328, 'RWD', 'v8', '3.8L V8 Twin-Turbo', 8500, true, '#64748b', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('McLaren', 'Elva', 2021, 'hypercar', 815, 2.8, 327, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 8500, true, '#0369a1', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 4 }),
  c('McLaren', 'F1', 1995, 'hypercar', 627, 3.2, 386, 'RWD', 'v12', '6.1L V12 BMW NA', 7500, false, '#f97316', { wheelStyle: 'forged5', spoiler: 'none', exhaustCount: 4 }),

  // 10. Bugatti (10)
  c('Bugatti', 'Chiron Super Sport', 2022, 'hypercar', 1600, 2.4, 490, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 7100, true, '#e2e8f0', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#dc2626' }),
  c('Bugatti', 'Veyron Super Sport', 2011, 'hypercar', 1200, 2.5, 431, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 6600, true, '#111827', { wheelStyle: 'forged5', caliperColor: '#ea580c', exhaustCount: 2 }),
  c('Bugatti', 'Divo', 2020, 'hypercar', 1500, 2.4, 380, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 6900, true, '#334155', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#06b6d4' }),
  c('Bugatti', 'Bolide', 2024, 'hypercar', 1600, 2.2, 500, 'AWD', 'w16', '8.0L W16 Track', 7100, true, '#1d4ed8', { wheelStyle: 'turbofan', spoiler: 'gt', caliperColor: '#06b6d4' }),
  c('Bugatti', 'Tourbillon', 2026, 'hypercar', 1800, 2.0, 445, 'AWD', 'v16', '8.3L V16 Hybrid NA', 9000, false, '#1e3a8a', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#3b82f6' }),
  c('Bugatti', 'La Voiture Noire', 2021, 'hypercar', 1500, 2.4, 420, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 6900, true, '#090b10', { wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 6 }),
  c('Bugatti', 'Centodieci', 2022, 'hypercar', 1600, 2.4, 380, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 7100, true, '#f8fafc', { wheelStyle: 'forged5', spoiler: 'gt' }),
  c('Bugatti', 'Mistral', 2024, 'hypercar', 1600, 2.4, 420, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 7100, true, '#18181b', { wheelStyle: 'forged5', caliperColor: '#eab308' }),
  c('Bugatti', 'EB110 SS', 1994, 'hypercar', 611, 3.2, 351, 'AWD', 'v12', '3.5L V12 Quad-Turbo', 8250, true, '#1d4ed8', { boxy: true, wheelStyle: 'dish', spoiler: 'gt', exhaustCount: 2 }),
  c('Bugatti', 'Chiron Pur Sport', 2021, 'hypercar', 1500, 2.3, 350, 'AWD', 'w16', '8.0L W16 Quad-Turbo', 6900, true, '#0284c7', { wheelStyle: 'turbofan', spoiler: 'gt', exhaustCount: 2 }),

  // 11. Koenigsegg (10)
  c('Koenigsegg', 'Jesko Absolut', 2024, 'hypercar', 1600, 2.5, 531, 'RWD', 'v8', '5.0L V8 Twin-Turbo', 8500, true, '#475569', { wheelStyle: 'forged5', spoiler: 'none', caliperColor: '#f97316', exhaustCount: 1 }),
  c('Koenigsegg', 'Regera', 2020, 'hypercar', 1500, 2.8, 404, 'RWD', 'v8', '5.0L V8 Direct Drive', 8250, true, '#7f1d1d', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 1 }),
  c('Koenigsegg', 'Agera RS', 2017, 'hypercar', 1360, 2.8, 447, 'RWD', 'v8', '5.0L V8 Twin-Turbo', 8250, true, '#dc2626', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 1 }),
  c('Koenigsegg', 'One:1', 2015, 'hypercar', 1360, 2.8, 440, 'RWD', 'v8', '5.0L V8 Twin-Turbo', 8250, true, '#cbd5e1', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#f97316', exhaustCount: 1 }),
  c('Koenigsegg', 'Gemera', 2025, 'hypercar', 2300, 1.9, 400, 'AWD', 'v8', '5.0L V8 + Dark Matter', 8500, true, '#64748b', { length: 4.97, wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Koenigsegg', 'CC850', 2024, 'hypercar', 1385, 2.7, 450, 'RWD', 'v8', '5.0L V8 Twin-Turbo', 8500, true, '#94a3b8', { wheelStyle: 'dish', spoiler: 'none', exhaustCount: 1 }),
  c('Koenigsegg', 'CCXR', 2009, 'hypercar', 1018, 2.9, 400, 'RWD', 'v8', '4.7L V8 Twin-Superch.', 7500, true, '#111827', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 1 }),
  c('Koenigsegg', 'CCR', 2005, 'hypercar', 806, 3.2, 388, 'RWD', 'v8', '4.7L V8 Twin-Superch.', 7500, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'none', exhaustCount: 1 }),
  c('Koenigsegg', 'Jesko Attack', 2024, 'hypercar', 1600, 2.6, 480, 'RWD', 'v8', '5.0L V8 Twin-Turbo', 8500, true, '#f8fafc', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#84cc16', exhaustCount: 1 }),
  c('Koenigsegg', 'CC8S', 2003, 'hypercar', 655, 3.5, 390, 'RWD', 'v8', '4.7L V8 Supercharged', 7500, true, '#9ca3af', { wheelStyle: 'dish', spoiler: 'none', exhaustCount: 1 }),

  // 12. Aston Martin (10)
  c('Aston Martin', 'Valkyrie', 2024, 'hypercar', 1155, 2.5, 402, 'RWD', 'v12', '6.5L V12 Cosworth NA', 11100, false, '#065f46', { wheelStyle: 'turbofan', spoiler: 'gt', caliperColor: '#84cc16', exhaustCount: 2 }),
  c('Aston Martin', 'DBS Superleggera', 2023, 'coupe', 725, 3.4, 340, 'RWD', 'v12', '5.2L V12 Twin-Turbo', 7000, true, '#1e293b', { wheelStyle: 'mesh', caliperColor: '#facc15' }),
  c('Aston Martin', 'Vantage F1 Edition', 2023, 'coupe', 535, 3.6, 314, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 7000, true, '#14532d', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#84cc16' }),
  c('Aston Martin', 'DB11', 2022, 'coupe', 639, 3.7, 334, 'RWD', 'v12', '5.2L V12 Twin-Turbo', 7000, true, '#334155', { wheelStyle: 'mesh' }),
  c('Aston Martin', 'DB12', 2024, 'coupe', 680, 3.6, 325, 'RWD', 'v8', '4.0L V8 Twin-Turbo', 7000, true, '#064e3b', { wheelStyle: 'forged5', caliperColor: '#eab308' }),
  c('Aston Martin', 'Victor', 2021, 'coupe', 848, 3.0, 322, 'RWD', 'v12', '7.3L V12 Cosworth NA', 7800, false, '#1a2e25', { wheelStyle: 'centerlock', spoiler: 'ducktail', exhaustCount: 2 }),
  c('Aston Martin', 'One-77', 2011, 'hypercar', 760, 3.5, 354, 'RWD', 'v12', '7.3L V12 NA', 7500, false, '#94a3b8', { midEngine: false, wheelStyle: 'mesh' }),
  c('Aston Martin', 'Vulcan', 2016, 'hypercar', 831, 2.9, 360, 'RWD', 'v12', '7.0L V12 NA', 8000, false, '#15803d', { midEngine: false, wheelStyle: 'centerlock', spoiler: 'gt', exhaustCount: 2 }),
  c('Aston Martin', 'Rapide AMR', 2019, 'sedan', 603, 4.2, 330, 'RWD', 'v12', '6.0L V12 NA', 7000, false, '#065f46', { wheelStyle: 'mesh', spoiler: 'lip' }),
  c('Aston Martin', 'DBX 707', 2024, 'suv', 707, 3.3, 310, 'AWD', 'v8', '4.0L V8 Twin-Turbo', 6800, true, '#0f766e', { wheelStyle: 'forged5', caliperColor: '#84cc16' }),

  // 13. Dodge (10)
  c('Dodge', 'Challenger SRT Demon 170', 2023, 'coupe', 1025, 1.7, 346, 'RWD', 'v8', '6.2L V8 HEMI Superch.', 6500, true, '#7f1d1d', { boxy: true, wheelStyle: 'dish', spoiler: 'lip', exhaustCount: 2 }),
  c('Dodge', 'Charger SRT Hellcat Redeye', 2023, 'sedan', 807, 3.5, 326, 'RWD', 'v8', '6.2L V8 HEMI Superch.', 6500, true, '#18181b', { boxy: true, wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Dodge', 'Viper ACR', 2017, 'coupe', 645, 3.3, 285, 'RWD', 'v10', '8.4L V10 NA', 6400, false, '#dc2626', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Dodge', 'Durango SRT Hellcat', 2024, 'suv', 710, 3.5, 290, 'AWD', 'v8', '6.2L V8 HEMI Superch.', 6500, true, '#334155', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Dodge', 'Challenger SRT Super Stock', 2023, 'coupe', 807, 3.2, 270, 'RWD', 'v8', '6.2L V8 HEMI Superch.', 6500, true, '#4c1d95', { boxy: true, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Dodge', 'Charger Daytona', 2025, 'coupe', 670, 3.3, 260, 'AWD', 'ev', 'Dual-Motor Banshee', 14000, false, '#b91c1c', { boxy: true, wheelStyle: 'forged5', exhaustCount: 0 }),
  c('Dodge', 'Ram 1500 TRX', 2024, 'suv', 702, 4.5, 190, 'AWD', 'v8', '6.2L V8 HEMI Superch.', 6400, true, '#1f2937', { boxy: true, wheelStyle: 'offroad', length: 5.91, height: 2.04, exhaustCount: 2 }),
  c('Dodge', 'Viper GTS', 1998, 'coupe', 450, 4.0, 298, 'RWD', 'v10', '8.0L V10 NA', 6000, false, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'ducktail', exhaustCount: 2 }),
  c('Dodge', 'Neon SRT-4', 2005, 'sedan', 230, 5.6, 246, 'FWD', 'i4', '2.4L I4 Turbo', 6500, true, '#dc2626', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 2 }),
  c('Dodge', 'Magnum SRT-8', 2008, 'wagon', 425, 5.0, 270, 'RWD', 'v8', '6.1L V8 HEMI NA', 6400, false, '#1e293b', { boxy: true, wheelStyle: 'forged5', exhaustCount: 2 }),

  // 14. Ford (10)
  c('Ford', 'Mustang Shelby GT500', 2022, 'coupe', 760, 3.3, 290, 'RWD', 'v8', '5.2L V8 Predator SC', 7500, true, '#0284c7', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Ford', 'GT (2017)', 2017, 'hypercar', 656, 3.0, 347, 'RWD', 'v6', '3.5L V6 EcoBoost TT', 7000, true, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Ford', 'GT40', 1966, 'hypercar', 485, 4.2, 330, 'RWD', 'v8', '7.0L V8 FE NA', 6800, false, '#38bdf8', { wheelStyle: 'dish', spoiler: 'ducktail', height: 1.03, exhaustCount: 2 }),
  c('Ford', 'Focus RS', 2018, 'hatchback', 350, 4.7, 266, 'AWD', 'i4', '2.3L I4 EcoBoost', 6800, true, '#0284c7', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#0284c7', exhaustCount: 2 }),
  c('Ford', 'F-150 Raptor R', 2024, 'suv', 720, 3.8, 185, 'AWD', 'v8', '5.2L V8 Supercharged', 7000, true, '#ea580c', { boxy: true, wheelStyle: 'offroad', length: 5.9, height: 2.02, exhaustCount: 2 }),
  c('Ford', 'Mustang Dark Horse', 2024, 'coupe', 500, 4.1, 270, 'RWD', 'v8', '5.0L V8 Coyote NA', 7500, false, '#1e3a5f', { wheelStyle: 'forged5', spoiler: 'gt' }),
  c('Ford', 'Fiesta ST', 2023, 'hatchback', 200, 6.5, 230, 'FWD', 'i4', '1.5L EcoBoost Turbo', 6500, true, '#16a34a', { wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 2 }),
  c('Ford', 'Escort RS Cosworth', 1994, 'hatchback', 227, 5.7, 232, 'AWD', 'i4', '2.0L I4 Cosworth T', 7000, true, '#1d4ed8', { boxy: true, wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 1 }),
  c('Ford', 'Bronco Raptor', 2024, 'suv', 418, 5.6, 180, 'AWD', 'v6', '3.0L V6 EcoBoost TT', 6200, true, '#ea580c', { boxy: true, wheelStyle: 'offroad', height: 1.97, exhaustCount: 2 }),
  c('Ford', 'Mustang Mach 1', 2023, 'coupe', 480, 4.2, 267, 'RWD', 'v8', '5.0L V8 Coyote NA', 7500, false, '#64748b', { wheelStyle: 'dish', spoiler: 'lip' }),

  // 15. Chevrolet (10)
  c('Chevrolet', 'Corvette Z06 C8', 2024, 'hypercar', 670, 2.6, 312, 'RWD', 'v8', '5.5L V8 LT6 Flat-Plane', 8600, false, '#eab308', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Chevrolet', 'Corvette ZR1 C7', 2019, 'coupe', 755, 2.9, 341, 'RWD', 'v8', '6.2L V8 LT5 Superch.', 6600, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#ea580c' }),
  c('Chevrolet', 'Camaro ZL1 1LE', 2023, 'coupe', 650, 3.5, 305, 'RWD', 'v8', '6.2L V8 LT4 Superch.', 6500, true, '#dc2626', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Chevrolet', 'Camaro SS', 2024, 'coupe', 455, 4.0, 265, 'RWD', 'v8', '6.2L V8 LT1 NA', 6500, false, '#2563eb', { wheelStyle: 'forged5', spoiler: 'lip' }),
  c('Chevrolet', 'Chevelle SS 454', 1970, 'coupe', 450, 5.4, 225, 'RWD', 'v8', '7.4L V8 LS6 NA', 6000, false, '#991b1b', { boxy: true, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Chevrolet', 'Impala SS', 1996, 'sedan', 260, 7.0, 230, 'RWD', 'v8', '5.7L V8 LT1 NA', 5800, false, '#111827', { boxy: true, wheelStyle: 'forged5', length: 5.44, exhaustCount: 2 }),
  c('Chevrolet', 'Tahoe RST', 2024, 'suv', 420, 5.8, 200, 'AWD', 'v8', '6.2L V8 NA', 5800, false, '#1e293b', { boxy: true, wheelStyle: 'offroad', length: 5.35, height: 1.92 }),
  c('Chevrolet', 'Silverado ZR2', 2024, 'suv', 420, 5.9, 180, 'AWD', 'v8', '6.2L V8 NA', 5800, false, '#475569', { boxy: true, wheelStyle: 'offroad', length: 5.91, height: 1.99, exhaustCount: 2 }),
  c('Chevrolet', 'Corvette Stingray C2', 1967, 'coupe', 435, 4.7, 240, 'RWD', 'v8', '7.0L V8 L71 NA', 6500, false, '#1d4ed8', { wheelStyle: 'dish', length: 4.45, exhaustCount: 2 }),
  c('Chevrolet', 'Suburban', 2024, 'suv', 420, 6.2, 190, 'AWD', 'v8', '6.2L V8 NA', 5800, false, '#0f172a', { boxy: true, wheelStyle: 'offroad', length: 5.73, height: 1.92 }),

  // 16. Subaru (10)
  c('Subaru', 'Impreza WRX STI 22B', 1998, 'coupe', 280, 4.7, 248, 'AWD', 'i4', '2.2L Boxer-4 Turbo', 7800, true, '#0f4c9c', { boxy: true, wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 1 }),
  c('Subaru', 'WRX STI VA', 2021, 'sedan', 310, 4.9, 255, 'AWD', 'i4', '2.5L Boxer-4 Turbo', 7000, true, '#1d4ed8', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#84cc16' }),
  c('Subaru', 'BRZ', 2024, 'coupe', 234, 6.3, 226, 'RWD', 'i4', '2.4L Boxer-4 NA', 7400, false, '#2563eb', { wheelStyle: 'forged5', spoiler: 'ducktail', exhaustCount: 2 }),
  c('Subaru', 'Legacy B4 Blitzen', 2002, 'sedan', 280, 5.5, 240, 'AWD', 'i4', '2.0L Boxer-4 Twin-T', 7500, true, '#b91c1c', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Subaru', 'Forester STI', 2006, 'suv', 265, 5.4, 240, 'AWD', 'i4', '2.5L Boxer-4 Turbo', 7000, true, '#1d4ed8', { boxy: true, wheelStyle: 'mesh', spoiler: 'lip', height: 1.59, exhaustCount: 1 }),
  c('Subaru', 'Levorg STI', 2023, 'wagon', 275, 5.8, 240, 'AWD', 'i4', '2.4L Boxer-4 Turbo', 6600, true, '#e2e8f0', { wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Subaru', 'Impreza WRX GC8', 1999, 'sedan', 280, 4.9, 245, 'AWD', 'i4', '2.0L Boxer-4 Turbo', 7500, true, '#1e40af', { boxy: true, wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 1 }),
  c('Subaru', 'Outback Wilderness', 2024, 'wagon', 260, 6.1, 210, 'AWD', 'i4', '2.4L Boxer-4 Turbo', 6400, true, '#15803d', { wheelStyle: 'offroad', clearance: 0.24, exhaustCount: 2 }),
  c('Subaru', 'SVX', 1995, 'coupe', 231, 7.3, 248, 'AWD', 'flat6', '3.3L Boxer-6 NA', 6800, false, '#64748b', { wheelStyle: 'turbofan', exhaustCount: 2 }),
  c('Subaru', 'WRX TR', 2024, 'sedan', 271, 5.4, 245, 'AWD', 'i4', '2.4L Boxer-4 Turbo', 6500, true, '#dc2626', { wheelStyle: 'mesh', caliperColor: '#dc2626', exhaustCount: 2 }),

  // 17. Mitsubishi (10)
  c('Mitsubishi', 'Lancer Evolution IX MR', 2006, 'sedan', 286, 4.7, 250, 'AWD', 'i4', '2.0L I4 4G63T', 7500, true, '#94a3b8', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 1 }),
  c('Mitsubishi', 'Lancer Evolution X Final Edition', 2015, 'sedan', 307, 4.6, 250, 'AWD', 'i4', '2.0L I4 4B11T', 7500, true, '#f8fafc', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Mitsubishi', 'Lancer Evolution VI Tommi Makinen', 2000, 'sedan', 280, 4.4, 245, 'AWD', 'i4', '2.0L I4 4G63T', 7500, true, '#dc2626', { boxy: true, wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 1 }),
  c('Mitsubishi', 'Eclipse GSX', 1999, 'coupe', 210, 6.4, 230, 'AWD', 'i4', '2.0L I4 4G63T', 7000, true, '#16a34a', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 2 }),
  c('Mitsubishi', '3000GT VR-4', 1998, 'coupe', 320, 4.9, 250, 'AWD', 'v6', '3.0L V6 Twin-Turbo', 7000, true, '#b91c1c', { wheelStyle: 'forged5', spoiler: 'gt' }),
  c('Mitsubishi', 'Pajero Evolution', 1998, 'suv', 280, 6.9, 200, 'AWD', 'v6', '3.5L V6 MIVEC NA', 7000, false, '#f8fafc', { boxy: true, wheelStyle: 'offroad', spoiler: 'gt', length: 4.07, exhaustCount: 1 }),
  c('Mitsubishi', 'Galant VR-4', 2000, 'sedan', 280, 5.4, 240, 'AWD', 'v6', '2.5L V6 Twin-Turbo', 7000, true, '#334155', { boxy: true, wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 2 }),
  c('Mitsubishi', 'Starion', 1988, 'coupe', 197, 6.8, 225, 'RWD', 'i4', '2.6L I4 Turbo', 6200, true, '#991b1b', { boxy: true, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Mitsubishi', 'FTO GPX', 1997, 'coupe', 200, 6.8, 225, 'FWD', 'v6', '2.0L V6 MIVEC NA', 8000, false, '#1e3a8a', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Mitsubishi', 'Outlander Ralliart', 2024, 'suv', 248, 6.8, 210, 'AWD', 'i4', '2.4L PHEV Hybrid', 6000, false, '#e2e8f0', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),

  // 18. Mazda (10)
  c('Mazda', 'RX-7 FD3S Spirit R', 2002, 'coupe', 280, 4.9, 250, 'RWD', 'rotary', '1.3L 13B-REW Twin-Rotor', 8500, true, '#475569', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 1 }),
  c('Mazda', 'RX-7 FC3S', 1990, 'coupe', 205, 6.4, 240, 'RWD', 'rotary', '1.3L 13B-T Rotor', 7500, true, '#f8fafc', { boxy: true, wheelStyle: 'dish', spoiler: 'lip', exhaustCount: 2 }),
  c('Mazda', 'RX-8 Spirit R', 2012, 'coupe', 235, 6.4, 235, 'RWD', 'rotary', '1.3L Renesis 13B NA', 9000, false, '#991b1b', { wheelStyle: 'mesh', spoiler: 'lip', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Mazda', 'MX-5 Miata ND', 2024, 'coupe', 184, 6.5, 219, 'RWD', 'i4', '2.0L Skyactiv-G NA', 7500, false, '#b91c1c', { wheelStyle: 'mesh', length: 3.91, height: 1.23, exhaustCount: 2 }),
  c('Mazda', 'Mazdaspeed3', 2013, 'hatchback', 263, 5.8, 250, 'FWD', 'i4', '2.3L DISI Turbo', 6700, true, '#dc2626', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 2 }),
  c('Mazda', 'Mazdaspeed6', 2007, 'sedan', 274, 5.9, 240, 'AWD', 'i4', '2.3L DISI Turbo', 6700, true, '#334155', { wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 2 }),
  c('Mazda', 'Cosmo Sport', 1968, 'coupe', 128, 8.7, 200, 'RWD', 'rotary', '1.0L 10A Twin-Rotor', 7500, false, '#f8fafc', { wheelStyle: 'dish', length: 4.14, exhaustCount: 2 }),
  c('Mazda', '787B Street', 1991, 'hypercar', 700, 2.8, 350, 'RWD', 'rotary', '2.6L R26B 4-Rotor NA', 9500, false, '#ea580c', { wheelStyle: 'turbofan', spoiler: 'gt', exhaustCount: 2 }),
  c('Mazda', 'CX-90', 2024, 'suv', 345, 6.3, 215, 'AWD', 'i6', '3.3L I6 Turbo Hybrid', 6500, true, '#7f1d1d', { wheelStyle: 'forged5', length: 5.12, exhaustCount: 2 }),
  c('Mazda', 'Furai', 2008, 'hypercar', 450, 3.1, 310, 'RWD', 'rotary', '2.0L 20B 3-Rotor', 9000, false, '#1f2937', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#ea580c', exhaustCount: 1 }),

  // 19. Honda (10)
  c('Honda', 'NSX-R NA2', 2002, 'hypercar', 290, 4.7, 270, 'RWD', 'v6', '3.2L V6 C32B NA', 8000, false, '#f8fafc', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#eab308', exhaustCount: 2 }),
  c('Honda', 'NSX Type S NC1', 2022, 'hypercar', 600, 2.9, 307, 'AWD', 'v6', '3.5L V6 Twin-T Hybrid', 7500, true, '#64748b', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#dc2626' }),
  c('Honda', 'Civic Type R FK8', 2021, 'hatchback', 320, 5.7, 272, 'FWD', 'i4', '2.0L I4 K20C1 Turbo', 7000, true, '#f8fafc', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 3 }),
  c('Honda', 'Civic Type R FL5', 2024, 'hatchback', 329, 5.4, 275, 'FWD', 'i4', '2.0L I4 K20C1 Turbo', 7000, true, '#dc2626', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 3 }),
  c('Honda', 'S2000 CR', 2008, 'coupe', 240, 5.7, 241, 'RWD', 'i4', '2.2L I4 F22C1 NA', 8200, false, '#eab308', { wheelStyle: 'forged5', spoiler: 'gt', length: 4.12, exhaustCount: 2 }),
  c('Honda', 'Integra Type R DC2', 1998, 'coupe', 200, 6.2, 233, 'FWD', 'i4', '1.8L I4 B18C NA', 8400, false, '#f8fafc', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 1 }),
  c('Honda', 'Integra Type R DC5', 2004, 'coupe', 220, 6.0, 240, 'FWD', 'i4', '2.0L I4 K20A NA', 8600, false, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 1 }),
  c('Honda', 'Accord Euro-R', 2003, 'sedan', 220, 6.7, 235, 'FWD', 'i4', '2.0L I4 K20A NA', 8300, false, '#475569', { wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 2 }),
  c('Honda', 'Prelude Type SH', 1999, 'coupe', 200, 6.9, 228, 'FWD', 'i4', '2.2L I4 H22A NA', 7400, false, '#991b1b', { boxy: true, wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Honda', 'CR-X SiR', 1990, 'hatchback', 160, 7.2, 222, 'FWD', 'i4', '1.6L I4 B16A NA', 8200, false, '#14532d', { boxy: true, wheelStyle: 'mesh', length: 3.76, exhaustCount: 2 }),

  // 20. Lexus (10)
  c('Lexus', 'LFA Nurburgring Package', 2012, 'coupe', 570, 3.7, 325, 'RWD', 'v10', '4.8L V10 1LR-GUE NA', 9000, false, '#ea580c', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 3 }),
  c('Lexus', 'LC 500', 2024, 'coupe', 477, 4.4, 270, 'RWD', 'v8', '5.0L V8 2UR-GSE NA', 7300, false, '#991b1b', { wheelStyle: 'forged5', spoiler: 'lip' }),
  c('Lexus', 'IS F', 2012, 'sedan', 423, 4.6, 270, 'RWD', 'v8', '5.0L V8 2UR-GSE NA', 6800, false, '#1d4ed8', { wheelStyle: 'mesh', spoiler: 'lip' }),
  c('Lexus', 'RC F Track Edition', 2023, 'coupe', 472, 4.0, 270, 'RWD', 'v8', '5.0L V8 2UR-GSE NA', 7300, false, '#cbd5e1', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626' }),
  c('Lexus', 'GS F', 2020, 'sedan', 477, 4.5, 270, 'RWD', 'v8', '5.0L V8 2UR-GSE NA', 7300, false, '#1e40af', { wheelStyle: 'mesh', caliperColor: '#ea580c' }),
  c('Lexus', 'LX 600', 2024, 'suv', 415, 6.9, 210, 'AWD', 'v6', '3.5L V6 Twin-Turbo', 6000, true, '#18181b', { boxy: true, wheelStyle: 'offroad', length: 5.1, height: 1.89, exhaustCount: 2 }),
  c('Lexus', 'LS 500', 2024, 'sedan', 422, 4.6, 250, 'AWD', 'v6', '3.4L V6 Twin-Turbo', 6200, true, '#475569', { length: 5.23, wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Lexus', 'GX 550', 2024, 'suv', 354, 6.5, 195, 'AWD', 'v6', '3.4L V6 Twin-Turbo', 6000, true, '#4d7c0f', { boxy: true, wheelStyle: 'offroad', height: 1.92, exhaustCount: 2 }),
  c('Lexus', 'IS 500 F Sport', 2024, 'sedan', 472, 4.4, 240, 'RWD', 'v8', '5.0L V8 2UR-GSE NA', 7300, false, '#64748b', { wheelStyle: 'mesh', spoiler: 'lip' }),
  c('Lexus', 'SC 430', 2006, 'coupe', 288, 6.2, 250, 'RWD', 'v8', '4.3L V8 3UZ-FE NA', 6200, false, '#cbd5e1', { wheelStyle: 'dish', exhaustCount: 2 }),

  // 21. Volkswagen (10)
  c('Volkswagen', 'Golf R Mk8', 2024, 'hatchback', 333, 4.6, 270, 'AWD', 'i4', '2.0L TSI EA888', 6800, true, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#2563eb' }),
  c('Volkswagen', 'Golf GTI Clubsport', 2024, 'hatchback', 300, 5.6, 250, 'FWD', 'i4', '2.0L TSI EA888', 6800, true, '#dc2626', { wheelStyle: 'mesh', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Volkswagen', 'Scirocco R', 2016, 'hatchback', 280, 5.5, 250, 'FWD', 'i4', '2.0L TSI Turbo', 6800, true, '#16a34a', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Volkswagen', 'Arteon R', 2023, 'wagon', 320, 4.9, 270, 'AWD', 'i4', '2.0L TSI Turbo', 6800, true, '#2563eb', { wheelStyle: 'mesh', spoiler: 'lip' }),
  c('Volkswagen', 'Touareg R', 2024, 'suv', 462, 5.1, 250, 'AWD', 'v6', '3.0L V6 PHEV Hybrid', 6500, true, '#334155', { wheelStyle: 'forged5', caliperColor: '#2563eb', exhaustCount: 2 }),
  c('Volkswagen', 'Passat R36', 2009, 'wagon', 300, 5.8, 250, 'AWD', 'v6', '3.6L VR6 FSI NA', 6800, false, '#1e40af', { wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Volkswagen', 'Corrado VR6', 1994, 'coupe', 190, 6.9, 235, 'FWD', 'v6', '2.9L VR6 NA', 6500, false, '#581c87', { boxy: true, wheelStyle: 'dish', spoiler: 'lip', exhaustCount: 2 }),
  c('Volkswagen', 'Phaeton W12', 2008, 'sedan', 450, 5.9, 250, 'AWD', 'w12', '6.0L W12 NA', 6500, false, '#18181b', { length: 5.17, wheelStyle: 'dish' }),
  c('Volkswagen', 'Beetle RSi', 2002, 'hatchback', 224, 6.4, 225, 'AWD', 'v6', '3.2L VR6 NA', 6600, false, '#94a3b8', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 2 }),
  c('Volkswagen', 'ID.R', 2019, 'hypercar', 680, 2.2, 270, 'AWD', 'ev', 'Dual-Motor Track EV', 15000, false, '#94a3b8', { wheelStyle: 'turbofan', spoiler: 'gt', exhaustCount: 0 }),

  // 22. Rolls-Royce (10)
  c('Rolls-Royce', 'Phantom VIII', 2024, 'sedan', 571, 5.3, 250, 'RWD', 'v12', '6.75L V12 Twin-Turbo', 6000, true, '#0f131a', { boxy: true, length: 5.76, width: 2.02, height: 1.65, wheelStyle: 'dish', caliperColor: '#475569', exhaustCount: 2 }),
  c('Rolls-Royce', 'Cullinan Black Badge', 2024, 'suv', 600, 4.9, 250, 'AWD', 'v12', '6.75L V12 Twin-Turbo', 6000, true, '#111827', { boxy: true, length: 5.34, height: 1.84, wheelStyle: 'forged5', exhaustCount: 2 }),
  c('Rolls-Royce', 'Wraith Black Badge', 2022, 'coupe', 632, 4.5, 250, 'RWD', 'v12', '6.6L V12 Twin-Turbo', 6200, true, '#1e293b', { length: 5.28, height: 1.5, wheelStyle: 'forged5', exhaustCount: 2 }),
  c('Rolls-Royce', 'Ghost', 2024, 'sedan', 571, 4.8, 250, 'AWD', 'v12', '6.75L V12 Twin-Turbo', 6000, true, '#cbd5e1', { boxy: true, length: 5.55, height: 1.57, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Rolls-Royce', 'Dawn', 2022, 'coupe', 571, 5.0, 250, 'RWD', 'v12', '6.6L V12 Twin-Turbo', 6000, true, '#ea580c', { length: 5.28, height: 1.5, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Rolls-Royce', 'Spectre', 2024, 'coupe', 585, 4.5, 250, 'AWD', 'ev', 'Dual-Motor Luxury EV', 12000, false, '#b45309', { length: 5.47, height: 1.56, wheelStyle: 'turbofan', exhaustCount: 0 }),
  c('Rolls-Royce', 'Boat Tail', 2022, 'coupe', 571, 5.0, 250, 'RWD', 'v12', '6.75L V12 Twin-Turbo', 6000, true, '#1e40af', { length: 5.8, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Rolls-Royce', 'Silver Shadow', 1975, 'sedan', 189, 10.5, 190, 'RWD', 'v8', '6.75L V8 NA', 4800, false, '#64748b', { boxy: true, length: 5.17, wheelStyle: 'dish', exhaustCount: 1 }),
  c('Rolls-Royce', 'Sweptail', 2017, 'coupe', 460, 5.6, 250, 'RWD', 'v12', '6.75L V12 NA', 5800, false, '#1f2937', { length: 5.6, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Rolls-Royce', 'Corniche', 2001, 'coupe', 325, 8.0, 215, 'RWD', 'v8', '6.75L V8 Turbo', 4800, true, '#7f1d1d', { boxy: true, length: 5.41, wheelStyle: 'dish', exhaustCount: 2 }),

  // 23. Bentley (10)
  c('Bentley', 'Continental GT Speed', 2025, 'coupe', 782, 3.2, 335, 'AWD', 'v8', '4.0L V8 Ultra Hybrid', 7000, true, '#065f46', { wheelStyle: 'mesh', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Bentley', 'Flying Spur Speed', 2025, 'sedan', 782, 3.5, 285, 'AWD', 'v8', '4.0L V8 Ultra Hybrid', 7000, true, '#334155', { length: 5.31, wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Bentley', 'Bentayga Speed', 2023, 'suv', 635, 3.9, 306, 'AWD', 'w12', '6.0L W12 Twin-Turbo', 6200, true, '#1e293b', { wheelStyle: 'forged5', length: 5.12 }),
  c('Bentley', 'Mulsanne Speed', 2019, 'sedan', 537, 4.9, 305, 'RWD', 'v8', '6.75L V8 Twin-Turbo', 5000, true, '#111827', { boxy: true, length: 5.57, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Bentley', 'Batur', 2024, 'coupe', 750, 3.3, 336, 'AWD', 'w12', '6.0L W12 Twin-Turbo', 6500, true, '#0f766e', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Bentley', 'Bacalar', 2021, 'coupe', 659, 3.5, 322, 'AWD', 'w12', '6.0L W12 Twin-Turbo', 6200, true, '#eab308', { wheelStyle: 'forged5', exhaustCount: 2 }),
  c('Bentley', 'Brooklands', 2009, 'coupe', 537, 5.3, 296, 'RWD', 'v8', '6.75L V8 Twin-Turbo', 5000, true, '#475569', { boxy: true, length: 5.41, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Bentley', 'Arnage T', 2007, 'sedan', 507, 5.5, 288, 'RWD', 'v8', '6.75L V8 Twin-Turbo', 5000, true, '#1e293b', { boxy: true, length: 5.4, wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Bentley', 'Continental Supersports', 2017, 'coupe', 710, 3.5, 336, 'AWD', 'w12', '6.0L W12 Twin-Turbo', 6400, true, '#f8fafc', { wheelStyle: 'mesh', spoiler: 'gt', exhaustCount: 2 }),
  c('Bentley', 'Azure', 2009, 'coupe', 456, 5.9, 270, 'RWD', 'v8', '6.75L V8 Twin-Turbo', 4800, true, '#1e3a8a', { boxy: true, length: 5.41, wheelStyle: 'dish', exhaustCount: 2 }),

  // 24. Maserati (10)
  c('Maserati', 'MC20', 2024, 'hypercar', 630, 2.9, 325, 'RWD', 'v6', '3.0L V6 Nettuno TT', 8000, true, '#f8fafc', { wheelStyle: 'forged5', caliperColor: '#2563eb', exhaustCount: 2 }),
  c('Maserati', 'GranTurismo Trofeo', 2024, 'coupe', 550, 3.5, 320, 'AWD', 'v6', '3.0L V6 Nettuno TT', 7500, true, '#7f1d1d', { wheelStyle: 'mesh', caliperColor: '#dc2626' }),
  c('Maserati', 'Quattroporte Trofeo', 2023, 'sedan', 580, 4.5, 326, 'RWD', 'v8', '3.8L V8 Twin-Turbo', 7000, true, '#1e293b', { length: 5.26, wheelStyle: 'mesh', caliperColor: '#dc2626' }),
  c('Maserati', 'Levante Trofeo', 2023, 'suv', 580, 4.1, 302, 'AWD', 'v8', '3.8L V8 Twin-Turbo', 7000, true, '#1d4ed8', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Maserati', 'Ghibli Trofeo', 2023, 'sedan', 580, 4.3, 326, 'RWD', 'v8', '3.8L V8 Twin-Turbo', 7000, true, '#dc2626', { wheelStyle: 'mesh', caliperColor: '#dc2626' }),
  c('Maserati', 'MC12', 2005, 'hypercar', 630, 3.8, 330, 'RWD', 'v12', '6.0L V12 NA', 7800, false, '#f8fafc', { length: 5.14, wheelStyle: 'forged5', spoiler: 'gt' }),
  c('Maserati', 'GranCabrio', 2024, 'coupe', 550, 3.6, 316, 'AWD', 'v6', '3.0L V6 Nettuno TT', 7500, true, '#0284c7', { wheelStyle: 'mesh' }),
  c('Maserati', '3200 GT', 2001, 'coupe', 370, 5.1, 280, 'RWD', 'v8', '3.2L V8 Twin-Turbo', 6800, true, '#065f46', { wheelStyle: 'forged5' }),
  c('Maserati', 'Shamal', 1992, 'coupe', 326, 5.3, 270, 'RWD', 'v8', '3.2L V8 Twin-Turbo', 6500, true, '#b91c1c', { boxy: true, wheelStyle: 'dish', length: 4.1 }),
  c('Maserati', 'Grecale Trofeo', 2024, 'suv', 530, 3.8, 285, 'AWD', 'v6', '3.0L V6 Nettuno TT', 7500, true, '#eab308', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),

  // 25. Alfa Romeo (10)
  c('Alfa Romeo', 'Giulia GTAm', 2022, 'sedan', 540, 3.6, 300, 'RWD', 'v6', '2.9L V6 Twin-Turbo', 7200, true, '#b91c1c', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#eab308', exhaustCount: 2 }),
  c('Alfa Romeo', 'Stelvio Quadrifoglio', 2024, 'suv', 520, 3.8, 285, 'AWD', 'v6', '2.9L V6 Twin-Turbo', 7200, true, '#dc2626', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Alfa Romeo', '4C Competizione', 2019, 'coupe', 240, 4.5, 258, 'RWD', 'i4', '1.75L I4 Turbo', 6500, true, '#94a3b8', { midEngine: true, length: 3.98, height: 1.18, wheelStyle: 'forged5', exhaustCount: 2 }),
  c('Alfa Romeo', '8C Competizione', 2008, 'coupe', 450, 4.2, 292, 'RWD', 'v8', '4.7L V8 Ferrari NA', 7500, false, '#991b1b', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Alfa Romeo', 'Brera', 2009, 'coupe', 260, 6.8, 240, 'AWD', 'v6', '3.2L V6 JTS NA', 6800, false, '#b91c1c', { wheelStyle: 'forged5' }),
  c('Alfa Romeo', '159 TI', 2010, 'sedan', 260, 7.0, 240, 'AWD', 'v6', '3.2L V6 JTS NA', 6800, false, '#1e293b', { wheelStyle: 'mesh', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Alfa Romeo', 'GTV6', 1985, 'coupe', 160, 8.2, 210, 'RWD', 'v6', '2.5L V6 Busso NA', 6800, false, '#7f1d1d', { boxy: true, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Alfa Romeo', 'Tonale', 2024, 'suv', 280, 6.2, 206, 'AWD', 'i4', '1.3L PHEV Turbo', 6200, true, '#15803d', { wheelStyle: 'forged5', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Alfa Romeo', 'SZ', 1991, 'coupe', 210, 7.0, 245, 'RWD', 'v6', '3.0L V6 Busso NA', 6800, false, '#dc2626', { boxy: true, wheelStyle: 'dish', spoiler: 'gt', length: 4.06, exhaustCount: 2 }),
  c('Alfa Romeo', 'Disco Volante', 2014, 'coupe', 450, 4.2, 291, 'RWD', 'v8', '4.7L V8 NA', 7500, false, '#065f46', { wheelStyle: 'mesh', exhaustCount: 2 }),

  // 26. Jaguar (10)
  c('Jaguar', 'F-Type R', 2024, 'coupe', 575, 3.7, 300, 'AWD', 'v8', '5.0L V8 Supercharged', 6800, true, '#064e3b', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#eab308' }),
  c('Jaguar', 'XE SV Project 8', 2019, 'sedan', 600, 3.7, 322, 'AWD', 'v8', '5.0L V8 Supercharged', 6800, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#eab308' }),
  c('Jaguar', 'XJ220', 1993, 'hypercar', 549, 3.6, 343, 'RWD', 'v6', '3.5L V6 Twin-Turbo', 7200, true, '#94a3b8', { length: 4.93, wheelStyle: 'turbofan', spoiler: 'none', exhaustCount: 2 }),
  c('Jaguar', 'XKR-S', 2013, 'coupe', 550, 4.4, 300, 'RWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#1d4ed8', { wheelStyle: 'mesh', spoiler: 'gt' }),
  c('Jaguar', 'F-Pace SVR', 2024, 'suv', 575, 4.0, 286, 'AWD', 'v8', '5.0L V8 Supercharged', 6800, true, '#0284c7', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Jaguar', 'XFR-S', 2015, 'sedan', 550, 4.6, 300, 'RWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#1d4ed8', { wheelStyle: 'mesh', spoiler: 'gt' }),
  c('Jaguar', 'E-Type', 1966, 'coupe', 265, 6.8, 240, 'RWD', 'i6', '4.2L I6 XK NA', 5800, false, '#065f46', { wheelStyle: 'dish', length: 4.45, exhaustCount: 2 }),
  c('Jaguar', 'C-X75', 2013, 'hypercar', 850, 2.9, 354, 'AWD', 'i4', '1.6L Twin-Ch. Hybrid', 10000, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'lip', exhaustCount: 2 }),
  c('Jaguar', 'I-Pace', 2024, 'suv', 400, 4.8, 200, 'AWD', 'ev', 'Dual-Motor 90kWh EV', 14000, false, '#475569', { wheelStyle: 'turbofan', height: 1.56, exhaustCount: 0 }),
  c('Jaguar', 'XJR', 2018, 'sedan', 575, 4.4, 300, 'RWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#111827', { length: 5.25, wheelStyle: 'mesh' }),

  // 27. Land Rover (10)
  c('Land Rover', 'Range Rover SV', 2024, 'suv', 615, 4.5, 261, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 6800, true, '#b45309', { boxy: true, length: 5.05, height: 1.87, wheelStyle: 'forged5' }),
  c('Land Rover', 'Range Rover Sport SVR', 2024, 'suv', 635, 3.8, 290, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 6800, true, '#0284c7', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Land Rover', 'Defender 110 V8', 2024, 'suv', 525, 5.4, 240, 'AWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#1f2937', { boxy: true, height: 1.97, wheelStyle: 'offroad' }),
  c('Land Rover', 'Defender 90 Works V8', 2021, 'suv', 405, 5.6, 171, 'AWD', 'v8', '5.0L V8 NA', 6500, false, '#065f46', { boxy: true, length: 4.15, height: 2.0, wheelStyle: 'offroad', exhaustCount: 2 }),
  c('Land Rover', 'Velar SVAutobiography', 2021, 'suv', 550, 4.5, 274, 'AWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#475569', { wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Land Rover', 'Discovery SVX', 2019, 'suv', 525, 5.2, 230, 'AWD', 'v8', '5.0L V8 Supercharged', 6500, true, '#64748b', { boxy: true, wheelStyle: 'offroad', height: 1.89 }),
  c('Land Rover', 'Freelander', 2014, 'suv', 240, 8.8, 200, 'AWD', 'i4', '2.0L Si4 Turbo', 6200, true, '#0f4c9c', { boxy: true, wheelStyle: 'offroad', length: 4.5, exhaustCount: 2 }),
  c('Land Rover', 'Evoque', 2024, 'suv', 309, 6.4, 213, 'AWD', 'i4', '1.5L PHEV Hybrid', 6200, true, '#e2e8f0', { wheelStyle: 'forged5', length: 4.37, height: 1.65, exhaustCount: 2 }),
  c('Land Rover', 'Defender Octa', 2025, 'suv', 635, 4.0, 250, 'AWD', 'v8', '4.4L V8 Twin-Turbo', 6800, true, '#78350f', { boxy: true, wheelStyle: 'offroad', height: 1.99, clearance: 0.32 }),
  c('Land Rover', 'Series III', 1978, 'suv', 91, 18.0, 115, 'AWD', 'i6', '3.5L Rover V8 NA', 4500, false, '#4d7c0f', { boxy: true, wheelStyle: 'offroad', length: 4.4, height: 1.98, exhaustCount: 1 }),

  // 28. Pagani (10)
  c('Pagani', 'Zonda Cinque', 2009, 'hypercar', 678, 3.4, 350, 'RWD', 'v12', '7.3L V12 AMG NA', 7500, false, '#f8fafc', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 4 }),
  c('Pagani', 'Huayra BC', 2017, 'hypercar', 764, 2.8, 370, 'RWD', 'v12', '6.0L V12 AMG Biturbo', 6200, true, '#64748b', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 4 }),
  c('Pagani', 'Utopia', 2024, 'hypercar', 864, 2.8, 350, 'RWD', 'v12', '6.0L V12 AMG Biturbo', 6700, true, '#cbd5e1', { wheelStyle: 'turbofan', spoiler: 'none', exhaustCount: 4 }),
  c('Pagani', 'Zonda R', 2010, 'hypercar', 750, 2.7, 375, 'RWD', 'v12', '6.0L V12 CLK-GTR NA', 8500, false, '#111827', { wheelStyle: 'centerlock', spoiler: 'gt', caliperColor: '#eab308', exhaustCount: 4 }),
  c('Pagani', 'Huayra Roadster', 2019, 'hypercar', 764, 3.0, 360, 'RWD', 'v12', '6.0L V12 AMG Biturbo', 6200, true, '#1e3a8a', { wheelStyle: 'mesh', spoiler: 'lip', exhaustCount: 4 }),
  c('Pagani', 'Zonda F', 2006, 'hypercar', 650, 3.6, 345, 'RWD', 'v12', '7.3L V12 AMG NA', 7500, false, '#ea580c', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 4 }),
  c('Pagani', 'Zonda Tricolore', 2011, 'hypercar', 670, 3.4, 350, 'RWD', 'v12', '7.3L V12 AMG NA', 7500, false, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 4 }),
  c('Pagani', 'Imola', 2021, 'hypercar', 838, 2.7, 370, 'RWD', 'v12', '6.0L V12 AMG Biturbo', 6500, true, '#475569', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#ea580c', exhaustCount: 4 }),
  c('Pagani', 'Zonda HP Barchetta', 2018, 'hypercar', 800, 3.1, 355, 'RWD', 'v12', '7.3L V12 AMG NA', 7500, false, '#1e40af', { wheelStyle: 'forged5', spoiler: 'gt', exhaustCount: 4 }),
  c('Pagani', 'Codalunga', 2023, 'hypercar', 840, 2.8, 350, 'RWD', 'v12', '6.0L V12 AMG Biturbo', 6500, true, '#94a3b8', { length: 4.95, wheelStyle: 'mesh', spoiler: 'none', exhaustCount: 4 }),

  // 29. Cadillac (10)
  c('Cadillac', 'CT5-V Blackwing', 2024, 'sedan', 677, 3.4, 322, 'RWD', 'v8', '6.2L V8 LT4 Superch.', 6600, true, '#1d4ed8', { wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#dc2626' }),
  c('Cadillac', 'Escalade-V', 2024, 'suv', 682, 4.4, 200, 'AWD', 'v8', '6.2L V8 Supercharged', 6500, true, '#0f141c', { boxy: true, length: 5.38, height: 1.95, wheelStyle: 'forged5', caliperColor: '#dc2626' }),
  c('Cadillac', 'CTS-V Wagon', 2014, 'wagon', 564, 4.0, 300, 'RWD', 'v8', '6.2L V8 LSA Superch.', 6200, true, '#18181b', { boxy: true, wheelStyle: 'forged5', spoiler: 'lip', caliperColor: '#eab308', exhaustCount: 2 }),
  c('Cadillac', 'CT4-V Blackwing', 2024, 'sedan', 479, 3.9, 304, 'RWD', 'v6', '3.6L V6 Twin-Turbo', 6800, true, '#b91c1c', { wheelStyle: 'mesh', spoiler: 'lip', caliperColor: '#2563eb' }),
  c('Cadillac', 'ATS-V', 2019, 'coupe', 470, 3.8, 304, 'RWD', 'v6', '3.6L V6 Twin-Turbo', 6800, true, '#e2e8f0', { wheelStyle: 'forged5', spoiler: 'lip' }),
  c('Cadillac', 'XLR-V', 2008, 'coupe', 449, 4.6, 250, 'RWD', 'v8', '4.4L V8 Northstar SC', 6500, true, '#475569', { wheelStyle: 'dish' }),
  c('Cadillac', 'Celestiq', 2025, 'sedan', 655, 3.8, 240, 'AWD', 'ev', 'Dual-Motor Ultium EV', 13000, false, '#64748b', { length: 5.52, wheelStyle: 'turbofan', exhaustCount: 0 }),
  c('Cadillac', 'Lyriq-V', 2025, 'suv', 615, 3.3, 210, 'AWD', 'ev', 'Dual-Motor Ultium EV', 14000, false, '#334155', { wheelStyle: 'forged5', height: 1.62, exhaustCount: 0 }),
  c('Cadillac', 'Eldorado', 1976, 'coupe', 190, 10.5, 190, 'FWD', 'v8', '8.2L V8 Big-Block', 4500, false, '#f8fafc', { boxy: true, length: 5.69, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Cadillac', 'DeVille', 1998, 'sedan', 275, 7.6, 210, 'FWD', 'v8', '4.6L V8 Northstar NA', 6200, false, '#0f172a', { boxy: true, length: 5.33, wheelStyle: 'dish', exhaustCount: 2 }),

  // 30. Hyundai / Genesis (10)
  c('Hyundai / Genesis', 'Hyundai Ioniq 5 N', 2024, 'hatchback', 650, 3.4, 260, 'AWD', 'ev', 'Dual-Motor 800V N-eShift', 15000, false, '#38bdf8', { boxy: true, wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 0 }),
  c('Hyundai / Genesis', 'Hyundai Elantra N', 2024, 'sedan', 280, 5.3, 250, 'FWD', 'i4', '2.0L Theta II Turbo', 6800, true, '#38bdf8', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Hyundai i30 N', 2024, 'hatchback', 280, 5.4, 250, 'FWD', 'i4', '2.0L T-GDI Turbo', 6800, true, '#38bdf8', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Genesis G70 3.3T', 2024, 'sedan', 370, 4.7, 270, 'AWD', 'v6', '3.3L V6 Twin-Turbo', 6500, true, '#991b1b', { wheelStyle: 'mesh', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Genesis G80 Sport', 2024, 'sedan', 380, 5.0, 250, 'AWD', 'v6', '3.5L V6 Twin-Turbo', 6500, true, '#334155', { length: 5.0, wheelStyle: 'mesh', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Genesis G90', 2024, 'sedan', 415, 5.2, 250, 'AWD', 'v6', '3.5L V6 e-Superch.', 6400, true, '#111827', { length: 5.28, wheelStyle: 'dish', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Hyundai Veloster N', 2022, 'hatchback', 275, 5.6, 250, 'FWD', 'i4', '2.0L T-GDI Turbo', 6800, true, '#0284c7', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Genesis Coupe 3.8', 2016, 'coupe', 348, 5.3, 250, 'RWD', 'v6', '3.8L V6 Lambda NA', 6800, false, '#eab308', { wheelStyle: 'forged5', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 2 }),
  c('Hyundai / Genesis', 'Hyundai N Vision 74', 2024, 'coupe', 680, 3.0, 250, 'RWD', 'ev', 'Hydrogen + Dual-Motor', 14000, false, '#94a3b8', { boxy: true, wheelStyle: 'turbofan', spoiler: 'gt', caliperColor: '#dc2626', exhaustCount: 0 }),
  c('Hyundai / Genesis', 'Genesis GV80 Coupe', 2025, 'suv', 415, 5.3, 240, 'AWD', 'v6', '3.5L V6 e-Superch.', 6400, true, '#ea580c', { wheelStyle: 'forged5', spoiler: 'ducktail', caliperColor: '#dc2626' })
];

export function getBrandsList() {
  return BRANDS_META.map((meta) => ({
    ...meta,
    count: CARS_CATALOG.filter((car) => car.brand === meta.name).length
  }));
}

export function getCarById(id) {
  return CARS_CATALOG.find((car) => car.id === id) || CARS_CATALOG[0];
}
