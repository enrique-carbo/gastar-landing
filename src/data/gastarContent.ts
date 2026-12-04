export type AccountType = 'Activo' | 'Pasivo' | 'Patrimonio' | 'Ingreso' | 'Gasto';

export interface AccountOption {
  id: string;
  label: string;
  root: string;
  name: string;
  type: AccountType;
  protectedRoot?: boolean;
}

export interface BookPreset {
  id: string;
  name: string;
  currency: string;
  symbol: string;
  description: string;
  initialIncome: number;
  initialExpense: number;
  balances: Record<string, number>;
}

export interface MovementRecipe {
  id: string;
  title: string;
  fromId: string;
  toId: string;
  defaultAmount: number;
  description: string;
  why: string;
  flowImpactLabel: string;
}

export interface AccountTypeMeta {
  type: AccountType;
  rootName: string;
  purpose: string;
  examples: string;
  naturalSign: string;
}

export interface SecurityCardSpec {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  artifact: string;
  wide?: boolean;
}

export interface RoutineStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface PlatformRelease {
  id: 'linux' | 'windows' | 'android' | 'source';
  name: string;
  format: string;
  dataDir: string;
  note: string;
  ctaLabel: string;
  href: string;
}

export const GITHUB_REPO_URL = 'https://github.com/enrique-carbo/gastar';
export const GITHUB_RELEASES_URL = 'https://github.com/enrique-carbo/gastar/releases';
export const LATEST_VERSION = 'v0.4.1';

export const TRUST_PILLARS = [
  { label: 'Arquitectura', value: '100% Offline' },
  { label: 'Base cifrada', value: 'SQLCipher' },
  { label: 'Backups ZIP', value: 'AES-256-GCM' },
  { label: 'Contabilidad', value: 'Multi-moneda' },
];

export const ACCOUNT_TYPES_META: AccountTypeMeta[] = [
  {
    type: 'Activo',
    rootName: 'Activos',
    purpose: 'Dinero disponible y bienes líquidos.',
    examples: 'Efectivo, Caja de Ahorros',
    naturalSign: 'Directo (+ entra, − sale)',
  },
  {
    type: 'Pasivo',
    rootName: 'Pasivos',
    purpose: 'Deudas y compromisos pendientes.',
    examples: 'Tarjeta de crédito, Préstamo',
    naturalSign: 'Invertido (+ deuda contraída, − pago)',
  },
  {
    type: 'Patrimonio',
    rootName: 'Patrimonio',
    purpose: 'Saldo inicial y resultado acumulado.',
    examples: 'Apertura',
    naturalSign: 'Invertido (capital de arranque)',
  },
  {
    type: 'Ingreso',
    rootName: 'Ingresos',
    purpose: 'Entradas reales de dinero.',
    examples: 'Sueldo, Alquiler cobrado, Ventas',
    naturalSign: 'Invertido (+ plata que entró)',
  },
  {
    type: 'Gasto',
    rootName: 'Gastos',
    purpose: 'Consumos y servicios del período.',
    examples: 'Alimentos, Transporte, Servicios',
    naturalSign: 'Directo (+ consumo registrado)',
  },
];

export const DEMO_ACCOUNTS: AccountOption[] = [
  { id: 'ing-sueldo', label: 'Ingresos / Sueldo', root: 'Ingresos', name: 'Sueldo', type: 'Ingreso' },
  { id: 'ing-ventas', label: 'Ingresos / Ventas', root: 'Ingresos', name: 'Ventas', type: 'Ingreso' },
  { id: 'act-efectivo', label: 'Activos / Efectivo', root: 'Activos', name: 'Efectivo', type: 'Activo' },
  { id: 'act-caja', label: 'Activos / Caja de Ahorros', root: 'Activos', name: 'Caja de Ahorros', type: 'Activo' },
  { id: 'pas-tarjeta', label: 'Pasivos / Tarjeta', root: 'Pasivos', name: 'Tarjeta', type: 'Pasivo' },
  { id: 'pat-apertura', label: 'Patrimonio / Apertura', root: 'Patrimonio', name: 'Apertura', type: 'Patrimonio' },
  { id: 'gas-alimentos', label: 'Gastos / Alimentos', root: 'Gastos', name: 'Alimentos', type: 'Gasto' },
  { id: 'gas-transporte', label: 'Gastos / Transporte', root: 'Gastos', name: 'Transporte', type: 'Gasto' },
  { id: 'gas-servicios', label: 'Gastos / Servicios', root: 'Gastos', name: 'Servicios', type: 'Gasto' },
];

export const DEMO_BOOKS: BookPreset[] = [
  {
    id: 'casa',
    name: 'Casa',
    currency: 'ARS',
    symbol: '$',
    description: 'Finanzas cotidianas del hogar en moneda local.',
    initialIncome: 1450000,
    initialExpense: 618500,
    balances: {
      'ing-sueldo': 1450000,
      'ing-ventas': 0,
      'act-efectivo': 124500,
      'act-caja': 782000,
      'pas-tarjeta': 185000,
      'pat-apertura': 110000,
      'gas-alimentos': 312000,
      'gas-transporte': 94500,
      'gas-servicios': 212000,
    },
  },
  {
    id: 'viaje',
    name: 'Viaje 2026',
    currency: 'EUR',
    symbol: '€',
    description: 'Presupuesto aislado en euros sin mezcla de monedas.',
    initialIncome: 2400,
    initialExpense: 890,
    balances: {
      'ing-sueldo': 0,
      'ing-ventas': 2400,
      'act-efectivo': 460,
      'act-caja': 1050,
      'pas-tarjeta': 140,
      'pat-apertura': 140,
      'gas-alimentos': 320,
      'gas-transporte': 410,
      'gas-servicios': 160,
    },
  },
];

export const MOVEMENT_RECIPES: MovementRecipe[] = [
  {
    id: 'sueldo',
    title: 'Sueldo cobrado',
    fromId: 'ing-sueldo',
    toId: 'act-caja',
    defaultAmount: 120000,
    description: 'Cobro mensual',
    why: 'Entró plata desde una cuenta de Ingreso y se guardó en tu Caja de Ahorros.',
    flowImpactLabel: 'Suma al flujo',
  },
  {
    id: 'gasto-efectivo',
    title: 'Gasto en efectivo',
    fromId: 'act-efectivo',
    toId: 'gas-alimentos',
    defaultAmount: 18500,
    description: 'Compra semanal de almacén',
    why: 'Salió plata de tu Efectivo y quedó registrada como consumo en Alimentos.',
    flowImpactLabel: 'Resta del flujo',
  },
  {
    id: 'transferencia',
    title: 'Transferencia',
    fromId: 'act-efectivo',
    toId: 'act-caja',
    defaultAmount: 45000,
    description: 'Depósito en banco',
    why: 'Solo cambió de lugar entre dos Activos. No altera tus ingresos ni tu patrimonio.',
    flowImpactLabel: 'Neutro en flujo',
  },
  {
    id: 'saldo-inicial',
    title: 'Saldo inicial',
    fromId: 'pat-apertura',
    toId: 'act-efectivo',
    defaultAmount: 80000,
    description: 'Efectivo al abrir el libro',
    why: 'Arrancás el libro con dinero existente sin contarlo falsamente como un ingreso del mes.',
    flowImpactLabel: 'Neutro en flujo',
  },
  {
    id: 'compra-tarjeta',
    title: 'Compra con tarjeta',
    fromId: 'pas-tarjeta',
    toId: 'gas-alimentos',
    defaultAmount: 32000,
    description: 'Supermercado con crédito',
    why: 'Generaste deuda en Pasivos / Tarjeta y registraste el consumo hoy, sin tocar efectivo.',
    flowImpactLabel: 'Resta del flujo',
  },
  {
    id: 'pago-tarjeta',
    title: 'Pago de la tarjeta',
    fromId: 'act-caja',
    toId: 'pas-tarjeta',
    defaultAmount: 50000,
    description: 'Liquidación de resumen',
    why: 'Cancelás la deuda del Pasivo usando dinero de Caja. No duplica el gasto ya registrado.',
    flowImpactLabel: 'Neutro en flujo',
  },
  {
    id: 'devolucion',
    title: 'Devolución de un gasto',
    fromId: 'gas-alimentos',
    toId: 'act-efectivo',
    defaultAmount: 9500,
    description: 'Reintegro por compra cancelada',
    why: 'Revertís parcialmente un gasto previo y el dinero vuelve a tu Efectivo.',
    flowImpactLabel: 'Suma al flujo',
  },
];

export const SECURITY_SPECS: SecurityCardSpec[] = [
  {
    id: 'sqlcipher',
    index: '01',
    title: 'Base SQLCipher derivada de tu contraseña',
    summary:
      'Al iniciar por primera vez creás una contraseña maestra de al menos 8 caracteres. Esa clave cifra toda la base local con SQLCipher.',
    detail:
      'La contraseña nunca se escribe en disco: solo se guardan la sal y los parámetros criptográficos en boveda.json.',
    artifact: 'boveda.json + gastar.db',
    wide: true,
  },
  {
    id: 'lock',
    index: '02',
    title: 'Bloqueo inmediato en memoria',
    summary:
      'El botón Bloquear cierra la base de datos y descarta la clave derivada de la memoria RAM al instante.',
    detail:
      'Ideal cuando dejás la computadora o el teléfono desatendido y no querés dejar tus saldos expuestos.',
    artifact: 'Cierre limpio de sesión',
  },
  {
    id: 'rekey',
    index: '03',
    title: 'Cambio de clave sin riesgo de corrupción',
    summary:
      'Nunca se re-cifra la base en vivo. GASTAR re-exporta a un archivo nuevo y verifica la lectura antes de activarlo.',
    detail:
      'Si algo falla durante el proceso, la bóveda anterior permanece intacta. Cada backup conserva su propia contraseña.',
    artifact: 'gastar.db.rekey → verificación',
  },
  {
    id: 'backups',
    index: '04',
    title: 'Backups ZIP cifrados con AES-256-GCM',
    summary:
      'Exportá libros, cuentas, asientos y monedas en un paquete portable protegido con una contraseña dedicada o tu clave maestra.',
    detail:
      'La restauración es transaccional: reemplaza los datos solo si el ZIP valida íntegramente. Sin nube, el backup es tu red de seguridad.',
    artifact: 'manifest.json + data.enc',
    wide: true,
  },
];

export const KNOWN_LIMITS: string[] = [
  'Sin servidor, sin cuentas de usuario ni sincronización automática entre dispositivos.',
  'Sin recuperación de contraseña maestra: si la olvidás, necesitás un backup cifrado y su clave.',
  'Sin conversión automática de moneda dentro de un mismo libro: cada moneda vive en su libro.',
  'Sin partida doble formal ni diario contable de N líneas: movimientos directos origen → destino.',
  'Sin presupuestos rígidos, telemetría ni auto-bloqueo por inactividad.',
];

export const RECOMMENDED_ROUTINE: RoutineStep[] = [
  {
    step: '01',
    title: 'Creá un libro con su moneda',
    description: 'Por ejemplo Casa en ARS o Viaje 2026 en EUR. La moneda queda fija al registrar el primer asiento.',
  },
  {
    step: '02',
    title: 'Armá tu árbol mínimo de cuentas',
    description: 'Efectivo, Caja de Ahorros, Sueldo, Alimentos y Tarjeta sobre las 5 raíces sembradas.',
  },
  {
    step: '03',
    title: 'Cargá tu saldo inicial',
    description: 'Mové desde Patrimonio / Apertura hacia Activos / Efectivo para no inflar tus ingresos.',
  },
  {
    step: '04',
    title: 'Registrá cada asiento con su dirección',
    description: 'Monto siempre positivo; el formulario previsualiza el efecto sobre el saldo antes de guardar.',
  },
  {
    step: '05',
    title: 'Revisá el Resumen y las Estadísticas',
    description:
      'Controlá Ingresos, Gastos y Flujo neto sin mezclar divisas; en Estadísticas ves el flujo mensual de cada libro en 6 o 12 meses.',
  },
  {
    step: '06',
    title: 'Exportá un backup cifrado',
    description:
      'Guardá el ZIP fuera del dispositivo y conservá su clave. Datos te avisa si nunca exportaste o si pasaron 30 días.',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'no-sign',
    question: '¿Por qué el monto nunca lleva signo negativo?',
    answer:
      'Porque la dirección del movimiento ya la definen las cuentas origen (Desde) y destino (Hacia). Un monto negativo volvería ambiguo quién pierde y quién gana saldo.',
  },
  {
    id: 'positive-debt',
    question: '¿Por qué un pasivo “positivo” representa deuda?',
    answer:
      'GASTAR muestra cada cuenta en su signo natural: los activos y gastos son directos, mientras que pasivos, ingresos y patrimonio se invierten para leerse de forma intuitiva. Si sube tu pasivo, aumentó tu deuda; cuando pagás la tarjeta, el saldo baja.',
  },
  {
    id: 'protected-roots',
    question: '¿Puedo borrar o archivar la cuenta Activos?',
    answer:
      'No. Las cinco raíces (Activos, Pasivos, Patrimonio, Ingresos y Gastos) están protegidas para mantener íntegro el libro. Podés renombrarlas y archivar cualquier subcuenta para ocultarlas sin perder su historial.',
  },
  {
    id: 'currency-change',
    question: '¿Puedo cambiar la moneda de un libro ya usado?',
    answer:
      'Solo mientras el libro no tenga asientos cargados. Una vez registrados movimientos, la moneda queda bloqueada para evitar mezclas inconsistentes; si necesitás operar en otra divisa, creá un libro nuevo.',
  },
  {
    id: 'forgot-password',
    question: '¿Qué pasa si olvido la contraseña maestra?',
    answer:
      'No existe recuperación ni puerta trasera porque no hay servidor ni copia de tu clave en disco. La única forma de recuperar tus finanzas es crear una bóveda nueva e importar un backup cifrado del que recuerdes su contraseña.',
  },
  {
    id: 'sync',
    question: '¿La app sincroniza entre teléfono y computadora?',
    answer:
      'No. Cada dispositivo mantiene su propia base cifrada local. Para mover o unificar datos entre dispositivos, exportá un backup ZIP cifrado e importalo en el otro equipo.',
  },
  {
    id: 'statistics',
    question: '¿Qué muestra la pestaña Estadísticas?',
    answer:
      'El flujo mensual de cada libro: barras de ingresos y gastos, saldo neto y un rango de 6 o 12 meses. Con Todos ves un bloque por libro con su moneda. Las devoluciones descuentan del ingreso o gasto correspondiente; las transferencias y los saldos iniciales no cuentan.',
  },
  {
    id: 'backup-reminder',
    question: '¿La app avisa cuándo conviene hacer un backup?',
    answer:
      'Sí. Datos muestra cuándo exportaste por última vez y avisa si nunca lo hiciste o si pasaron 30 días. Es un aviso local: no sube datos ni consulta servidores, y la fecha se registra solo cuando el guardado termina con éxito.',
  },
  {
    id: 'files-location',
    question: '¿Dónde se guardan mis archivos en disco?',
    answer:
      'En el directorio de configuración local de la aplicación. En Linux se alojan en ~/.config/ar.com.gastar/ bajo los archivos gastar.db y boveda.json. No los edites manualmente.',
  },
  {
    id: 'android-apk',
    question: '¿Cómo funciona la actualización en Android y desktop?',
    answer:
      'En escritorio instalás encima desde v0.4.0 sin migrar ni cambiar la contraseña. Desde v0.4.1, Android usa un APK release firmado con un keystore persistente (~6 MB, aarch64). Si tenés instalado el APK debug anterior, exportá un backup cifrado, desinstalá la app, instalá este APK e importá el backup desde Datos → Backup.',
  },
];

export const PLATFORM_RELEASES: PlatformRelease[] = [
  {
    id: 'linux',
    name: 'Linux',
    format: 'AppImage / .deb / .rpm · Sin firma digital',
    dataDir: '~/.config/ar.com.gastar/',
    note: 'Instalá encima de v0.4.0 sin migración de esquema ni cambio de contraseña maestra.',
    ctaLabel: 'Descargar para Linux',
    href: GITHUB_RELEASES_URL,
  },
  {
    id: 'windows',
    name: 'Windows',
    format: 'Instalador NSIS y MSI · Sin firma digital',
    dataDir: '%APPDATA%\\ar.com.gastar\\',
    note: 'Instalá encima de v0.4.0 y abrí con tu contraseña actual. Base SQLCipher y backups ZIP AES-256-GCM.',
    ctaLabel: 'Descargar para Windows',
    href: GITHUB_RELEASES_URL,
  },
  {
    id: 'android',
    name: 'Android',
    format: 'APK release firmado · aarch64 · ~6 MB',
    dataDir: 'Almacenamiento privado de la app',
    note: 'El mismo keystore firma las próximas versiones. Si venís del APK debug, exportá un backup, desinstalá la app, instalá este APK e importá el backup desde Datos → Backup.',
    ctaLabel: 'Descargar APK Android',
    href: GITHUB_RELEASES_URL,
  },
  {
    id: 'source',
    name: 'Código fuente',
    format: 'Repositorio abierto en GitHub',
    dataDir: 'enrique-carbo/gastar',
    note: 'Auditá cómo se deriva la clave, cómo se escribe boveda.json o compilá tu propio binario.',
    ctaLabel: 'Explorar repositorio',
    href: GITHUB_REPO_URL,
  },
];

export function computeBalanceEffect(
  account: AccountOption,
  role: 'from' | 'to',
  amount: number
): number {
  const isDirect = account.type === 'Activo' || account.type === 'Gasto';
  if (role === 'from') {
    return isDirect ? -amount : +amount;
  }
  return isDirect ? +amount : -amount;
}

export function computeFlowDelta(
  fromAccount: AccountOption,
  toAccount: AccountOption,
  amount: number
): number {
  let incomeDelta = 0;
  let expenseDelta = 0;

  if (fromAccount.type === 'Ingreso') incomeDelta += amount;
  if (toAccount.type === 'Ingreso') incomeDelta -= amount;
  if (toAccount.type === 'Gasto') expenseDelta += amount;
  if (fromAccount.type === 'Gasto') expenseDelta -= amount;

  return incomeDelta - expenseDelta;
}

export function formatMoney(amount: number, symbol: string, currency: string): string {
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: currency === 'EUR' ? 2 : 0,
    maximumFractionDigits: currency === 'EUR' ? 2 : 0,
  }).format(abs);
  const sign = amount < 0 ? '−' : '';
  return `${sign}${symbol} ${formatted}`;
}
