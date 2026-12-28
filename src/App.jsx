```react
import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Package,
  PackagePlus,
  History,
  Search,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Camera,
  MapPin,
  Clock,
  MessageCircle,
  PenTool,
  X,
  User,
  UserCheck,
  KeyRound,
  Leaf,
  Sparkles,
  ExternalLink,
  Trash2,
  ChevronDown,
  ChevronUp,
  Check,
  Phone,
  Barcode,
  Building,
  LogOut,
  ShieldCheck,
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Download,
  UserPlus,
  Ban,
  Eye,
  Lock,
  ToggleLeft,
  ToggleRight,
  BarChart3
} from 'lucide-react';

// ==========================================
// ESTRUTURA DO CONDOMÍNIO VILLA NATUREZA
// ==========================================
const BLOCOS = Array.from({ length: 21 }, (_, i) => String.fromCharCode(65 + i)); // A até U

const ANDARES = [
  { label: 'Térreo', aptos: ['001', '002', '003', '004'] },
  { label: '1º Andar', aptos: ['101', '102', '103', '104'] },
  { label: '2º Andar', aptos: ['201', '202', '203', '204'] },
  { label: '3º Andar', aptos: ['301', '302', '303', '304'] },
];

const TODOS_APTOS = ANDARES.flatMap((a) => a.aptos);

const LOCAIS_SUGERIDOS = [
  'Prateleira A1',
  'Prateleira A2',
  'Prateleira B1',
  'Prateleira B2',
  'Prateleira C1',
  'Geladeira',
  'Sala Fundos',
  'Balcão',
];

const INITIAL_USUARIOS = [
  {
    id: 'u-porteiro-1',
    nome: 'Carlos Silva',
    login: 'porteiro@villanatureza',
    pin: '1234',
    perfil: 'porteiro',
    turno: 'Dia (07h–19h)',
    ativo: true,
  },
  {
    id: 'u-porteiro-2',
    nome: 'Marcos Pereira',
    login: 'marcos@villanatureza',
    pin: '5678',
    perfil: 'porteiro',
    turno: 'Noite (19h–07h)',
    ativo: true,
  },
  {
    id: 'u-porteiro-3',
    nome: 'José Antônio',
    login: 'jose@villanatureza',
    pin: '2468',
    perfil: 'porteiro',
    turno: 'Folguista',
    ativo: false,
  },
  {
    id: 'u-sindica-1',
    nome: 'Mariana Costa',
    login: 'sindica@villanatureza',
    pin: '9999',
    perfil: 'sindica',
    turno: 'Administração',
    ativo: true,
  },
];

const INITIAL_MORADORES = [
  { id: 'm1', bloco: 'A', apto: '001', nome: 'Mariana Souza', telefone: '5579999112233', terceiros: 'Ana Paula (Diarista)', ativo: true },
  { id: 'm2', bloco: 'C', apto: '204', nome: 'Roberto Almeida', telefone: '5579999223344', terceiros: '', ativo: true },
  { id: 'm3', bloco: 'D', apto: '103', nome: 'Camila Barbosa', telefone: '5579999001122', terceiros: '', ativo: true },
  { id: 'm4', bloco: 'F', apto: '102', nome: 'Fernanda Costa', telefone: '5579999334455', terceiros: 'João Pedro (Esposo)', ativo: true },
  { id: 'm5', bloco: 'K', apto: '004', nome: 'Eduardo Santos', telefone: '5579999778899', terceiros: 'Ana Paula (Diarista)', ativo: true },
  { id: 'm6', bloco: 'M', apto: '204', nome: 'Lucas Mendes', telefone: '5579999445566', terceiros: '', ativo: true },
  { id: 'm7', bloco: 'Q', apto: '301', nome: 'Patrícia Oliveira', telefone: '5579999556677', terceiros: '', ativo: true },
  { id: 'm8', bloco: 'U', apto: '304', nome: 'Ricardo Ferreira', telefone: '5579999667788', terceiros: 'Carla Ferreira (Filha)', ativo: true },
];

const SUGESTOES_MORADORES = [
  { bloco: 'A', apto: '001', nome: 'Mariana Souza', telefone: '5579999112233' },
  { bloco: 'C', apto: '204', nome: 'Roberto Almeida', telefone: '5579999223344' },
  { bloco: 'F', apto: '102', nome: 'Fernanda Costa', telefone: '5579999334455' },
  { bloco: 'M', apto: '204', nome: 'Lucas Mendes', telefone: '5579999445566' },
  { bloco: 'Q', apto: '301', nome: 'Patrícia Oliveira', telefone: '5579999556677' },
  { bloco: 'U', apto: '304', nome: 'Ricardo Ferreira', telefone: '5579999667788' },
];

// Gera uma assinatura SVG fictícia em dataURL para o histórico inicial
const gerarAssinaturaMock = (texto) => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="100" viewBox="0 0 320 100">' +
    '<rect width="100%" height="100%" fill="#f8fafc"/>' +
    '<path d="M28,62 Q52,18 76,58 T128,54 Q152,30 176,60 T242,48 Q265,42 285,55" fill="none" stroke="#064e3b" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="28" y="88" font-family="sans-serif" font-size="11" fill="#64748b">' + texto + '</text>' +
    '</svg>';
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
};

const diasAtrasISO = (dias, horas = 2) => {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  d.setHours(d.getHours() - horas);
  return d.toISOString();
};

// ==========================================
// DADOS INICIAIS (VILLA NATUREZA: A–U / 001–304)
// ==========================================
const INITIAL_PENDENTES = [
  {
    id: 'vn-1',
    protocolo: '#VN-2026-0412',
    bloco: 'A',
    apto: '001',
    morador: 'Mariana Souza',
    telefone: '5579999112233',
    local: 'Prateleira A1',
    rastreio: 'BR984723104ML',
    pin: '4821',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(5, 3),
    fotoEtiqueta: null,
    avisoEnviado: true,
    dataAviso: diasAtrasISO(5, 2),
  },
  {
    id: 'vn-2',
    protocolo: '#VN-2026-0413',
    bloco: 'F',
    apto: '102',
    morador: 'Fernanda Costa',
    telefone: '5579999334455',
    local: 'Sala Fundos',
    rastreio: 'AMZ55201948BR',
    pin: '7390',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(4, 1),
    fotoEtiqueta: null,
    avisoEnviado: false,
    dataAviso: null,
  },
  {
    id: 'vn-3',
    protocolo: '#VN-2026-0415',
    bloco: 'M',
    apto: '204',
    morador: 'Lucas Mendes',
    telefone: '5579999445566',
    local: 'Prateleira B2',
    rastreio: 'SPXBR09283741',
    pin: '1542',
    recebidoPor: 'Marcos Pereira',
    dataEntrada: diasAtrasISO(2, 4),
    fotoEtiqueta: null,
    avisoEnviado: true,
    dataAviso: diasAtrasISO(2, 3),
  },
  {
    id: 'vn-4',
    protocolo: '#VN-2026-0416',
    bloco: 'C',
    apto: '204',
    morador: 'Roberto Almeida',
    telefone: '5579999223344',
    local: 'Prateleira A2',
    rastreio: 'JL88271625BR',
    pin: '6084',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(1, 2),
    fotoEtiqueta: null,
    avisoEnviado: true,
    dataAviso: diasAtrasISO(1, 1),
  },
  {
    id: 'vn-5',
    protocolo: '#VN-2026-0417',
    bloco: 'Q',
    apto: '301',
    morador: 'Patrícia Oliveira',
    telefone: '5579999556677',
    local: 'Prateleira C1',
    rastreio: '',
    pin: '3195',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(0, 3),
    fotoEtiqueta: null,
    avisoEnviado: false,
    dataAviso: null,
  },
  {
    id: 'vn-6',
    protocolo: '#VN-2026-0418',
    bloco: 'U',
    apto: '304',
    morador: 'Ricardo Ferreira',
    telefone: '5579999667788',
    local: 'Balcão',
    rastreio: 'LOG44192837BR',
    pin: '9215',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(0, 1),
    fotoEtiqueta: null,
    avisoEnviado: false,
    dataAviso: null,
  },
];

const INITIAL_HISTORICO = [
  {
    id: 'vh-1',
    protocolo: '#VN-2026-0409',
    bloco: 'D',
    apto: '103',
    morador: 'Camila Barbosa',
    telefone: '5579999001122',
    local: 'Prateleira A2',
    rastreio: 'AMZ00192837BR',
    pin: '3349',
    recebidoPor: 'Carlos Silva',
    dataEntrada: diasAtrasISO(3, 6),
    dataSaida: diasAtrasISO(2, 1),
    retiradoPorTipo: 'morador',
    retiradoPorNome: 'Camila Barbosa',
    retiradoPorDoc: '',
    entreguePor: 'Carlos Silva',
    assinatura: gerarAssinaturaMock('Camila Barbosa • Bloco D / AP 103'),
  },
  {
    id: 'vh-2',
    protocolo: '#VN-2026-0410',
    bloco: 'K',
    apto: '004',
    morador: 'Eduardo Santos',
    telefone: '5579999778899',
    local: 'Balcão',
    rastreio: 'BR1122334455X',
    pin: '8172',
    recebidoPor: 'Marcos Pereira',
    dataEntrada: diasAtrasISO(4, 2),
    dataSaida: diasAtrasISO(3, 4),
    retiradoPorTipo: 'terceiro',
    retiradoPorNome: 'Ana Paula (Diarista)',
    retiradoPorDoc: 'RG 3.456.789-0',
    entreguePor: 'Carlos Silva',
    assinatura: gerarAssinaturaMock('Ana Paula • Terceiro Autorizado'),
  },
];

const INITIAL_AUDITORIA = [
  { id: 'aud-1', protocolo: '#VN-2026-0418', bloco: 'U', apto: '304', acao: 'Recebimento', usuario: 'Carlos Silva', data: diasAtrasISO(0, 1), detalhe: 'Registrado no Balcão' },
  { id: 'aud-2', protocolo: '#VN-2026-0417', bloco: 'Q', apto: '301', acao: 'Recebimento', usuario: 'Carlos Silva', data: diasAtrasISO(0, 3), detalhe: 'Registrado na Prateleira C1' },
  { id: 'aud-3', protocolo: '#VN-2026-0416', bloco: 'C', apto: '204', acao: 'Recebimento', usuario: 'Carlos Silva', data: diasAtrasISO(1, 2), detalhe: 'Registrado na Prateleira A2' },
  { id: 'aud-4', protocolo: '#VN-2026-0415', bloco: 'M', apto: '204', acao: 'Recebimento', usuario: 'Marcos Pereira', data: diasAtrasISO(2, 4), detalhe: 'Registrado na Prateleira B2' },
  { id: 'aud-5', protocolo: '#VN-2026-0409', bloco: 'D', apto: '103', acao: 'Entrega', usuario: 'Carlos Silva', data: diasAtrasISO(2, 1), detalhe: 'Retirado por Camila Barbosa (PIN + Assinatura)' },
  { id: 'aud-6', protocolo: '#VN-2026-0410', bloco: 'K', apto: '004', acao: 'Entrega', usuario: 'Carlos Silva', data: diasAtrasISO(3, 4), detalhe: 'Retirado por Ana Paula (Terceiro)' },
];

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================
const calcularDiasAguardando = (isoString) => {
  const diffMs = Date.now() - new Date(isoString).getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
};

const formatarDataHora = (isoString) => {
  if (!isoString) return '';
  return new Date(isoString).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const gerarMensagemWhatsApp = (item) => {
  return `Olá, ${item.morador}! 🌿\n\nVocê tem uma encomenda aguardando retirada na portaria do *Condomínio Villa Natureza*.\n\n📄 *Protocolo:* ${item.protocolo}\n🏢 *Unidade:* Bloco ${item.bloco} • AP ${item.apto}\n📍 *Local na portaria:* ${item.local}${item.rastreio ? `\n🔎 *Rastreio:* ${item.rastreio}` : ''}\n🔑 *PIN de retirada:* *${item.pin}*\n\nApresente este código PIN na portaria para retirar.`;
};

// ==========================================
// COMPONENTE: ASSINATURA DIGITAL (CANVAS)
// ==========================================
function SignaturePad({ onChange }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const hasStrokeRef = useRef(false);

  const setupCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#064e3b';
    ctx.lineWidth = 2.8;
  };

  useEffect(() => {
    setupCanvas();
    window.addEventListener('resize', setupCanvas);
    return () => window.removeEventListener('resize', setupCanvas);
  }, []);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDrawing = (e) => {
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
  };

  const draw = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    hasStrokeRef.current = true;
    onChange(canvasRef.current.toDataURL('image/png'));
  };

  const stopDrawing = (e) => {
    if (!isDrawingRef.current) return;
    e.preventDefault();
    isDrawingRef.current = false;
    if (hasStrokeRef.current) {
      onChange(canvasRef.current.toDataURL('image/png'));
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    hasStrokeRef.current = false;
    onChange(null);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
          <PenTool className="w-4 h-4 text-emerald-700" />
          Assinatura Digital (dedo ou mouse)
        </label>
        <button
          type="button"
          onClick={clear}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 transition"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Limpar
        </button>
      </div>
      <div className="relative rounded-xl border-2 border-dashed border-emerald-300 bg-slate-50 overflow-hidden touch-none">
        <canvas
          ref={canvasRef}
          className="w-full h-40 cursor-crosshair block"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        <div className="pointer-events-none absolute inset-x-6 bottom-5 border-b border-slate-300 flex justify-center">
          <span className="bg-slate-50 px-2 text-[10px] uppercase tracking-wider text-slate-400 translate-y-2">
            Assine acima da linha
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================
export default function App() {
  // Autenticação e usuários
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [usuarios, setUsuarios] = useState(INITIAL_USUARIOS);
  const [moradores, setMoradores] = useState(INITIAL_MORADORES);
  const [auditoria, setAuditoria] = useState(INITIAL_AUDITORIA);

  // Estado da tela de login
  const [loginInput, setLoginInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [erroLogin, setErroLogin] = useState('');

  // Regras do condomínio (Síndica)
  const [regras, setRegras] = useState({
    diasAtrasoAlerta: 3,
    diasRetencaoFotosLGPD: 90,
    exigirPinNaBaixa: true,
    exigirAssinaturaDigital: true,
  });

  // Navegação
  const [abaAtiva, setAbaAtiva] = useState('pendentes'); // Porteiro: pendentes | receber | historico
  const [abaSindica, setAbaSindica] = useState('visao_geral'); // Síndica: visao_geral | moradores | auditoria | porteiros

  const [pendentes, setPendentes] = useState(INITIAL_PENDENTES);
  const [historico, setHistorico] = useState(INITIAL_HISTORICO);
  const [contadorProtocolo, setContadorProtocolo] = useState(419);

  // Filtros Porteiro
  const [buscaPendentes, setBuscaPendentes] = useState('');
  const [filtroBloco, setFiltroBloco] = useState('todos');
  const [apenasAtrasadas, setApenasAtrasadas] = useState(false);
  const [apenasSemAviso, setApenasSemAviso] = useState(false);
  const [buscaHistorico, setBuscaHistorico] = useState('');
  const [historicoExpandido, setHistoricoExpandido] = useState(null);

  // Filtros Síndica
  const [buscaMoradorSindica, setBuscaMoradorSindica] = useState('');
  const [filtroBlocoSindica, setFiltroBlocoSindica] = useState('todos');
  const [filtroAuditoriaStatus, setFiltroAuditoriaStatus] = useState('todos');
  const [filtroAuditoriaUsuario, setFiltroAuditoriaUsuario] = useState('todos');

  // Modais Síndica
  const [modalNovoMorador, setModalNovoMorador] = useState(false);
  const [novoMorador, setNovoMorador] = useState({ bloco: 'A', apto: '001', nome: '', telefone: '', terceiros: '' });
  const [modalNovoPorteiro, setModalNovoPorteiro] = useState(false);
  const [novoPorteiro, setNovoPorteiro] = useState({ nome: '', login: '', pin: '', turno: 'Dia (07h–19h)' });
  const [encomendaParaCancelar, setEncomendaParaCancelar] = useState(null);
  const [justificativaCancelamento, setJustificativaCancelamento] = useState('');
  const [comprovanteAuditoria, setComprovanteAuditoria] = useState(null);

  // Modais e Notificações comuns
  const [encomendaParaBaixa, setEncomendaParaBaixa] = useState(null);
  const [modalWhatsApp, setModalWhatsApp] = useState(null);
  const [modalSucessoRecebimento, setModalSucessoRecebimento] = useState(null);
  const [toast, setToast] = useState(null);

  // Formulário "Receber"
  const [formBloco, setFormBloco] = useState('A');
  const [formApto, setFormApto] = useState('001');
  const [formMorador, setFormMorador] = useState('');
  const [formTelefone, setFormTelefone] = useState('');
  const [formLocal, setFormLocal] = useState('Prateleira A1');
  const [formRastreio, setFormRastreio] = useState('');
  const [formFoto, setFormFoto] = useState(null);

  // Formulário do Modal "Dar Baixa"
  const [retiradaTipo, setRetiradaTipo] = useState('morador');
  const [terceiroNome, setTerceiroNome] = useState('');
  const [terceiroDoc, setTerceiroDoc] = useState('');
  const [pinDigitado, setPinDigitado] = useState('');
  const [assinaturaDataUrl, setAssinaturaDataUrl] = useState(null);
  const [erroBaixa, setErroBaixa] = useState('');

  const mostrarToast = (mensagem, tipo = 'sucesso') => {
    setToast({ mensagem, tipo });
    setTimeout(() => setToast(null), 3500);
  };

  const registrarLog = (protocolo, bloco, apto, acao, detalhe) => {
    setAuditoria((prev) => [
      {
        id: `aud-${Date.now()}`,
        protocolo,
        bloco,
        apto,
        acao,
        usuario: usuarioLogado?.nome || 'Sistema',
        data: new Date().toISOString(),
        detalhe,
      },
      ...prev,
    ]);
  };

  // ==========================================
  // AUTENTICAÇÃO
  // ==========================================
  const handleLogin = (e) => {
    e.preventDefault();
    setErroLogin('');
    const encontrado = usuarios.find(
      (u) =>
        u.login.toLowerCase() === loginInput.trim().toLowerCase() &&
        u.pin === pinInput.trim()
    );
    if (!encontrado) {
      setErroLogin('Usuário ou PIN inválido. Use os botões de acesso rápido abaixo.');
      return;
    }
    if (!encontrado.ativo) {
      setErroLogin('Este usuário está inativo. Contate a administração.');
      return;
    }
    setUsuarioLogado(encontrado);
    setAbaAtiva('pendentes');
    setAbaSindica('visao_geral');
    mostrarToast(`Bem-vindo(a), ${encontrado.nome}!`);
  };

  const acessoRapido = (user) => {
    setLoginInput(user.login);
    setPinInput(user.pin);
    setErroLogin('');
    setUsuarioLogado(user);
    setAbaAtiva('pendentes');
    setAbaSindica('visao_geral');
    mostrarToast(`Acesso rápido: ${user.nome} (${user.perfil === 'sindica' ? 'Síndica' : 'Porteiro'})`);
  };

  const handleLogout = () => {
    setUsuarioLogado(null);
    setLoginInput('');
    setPinInput('');
    setErroLogin('');
  };

  const atrasadasCount = useMemo(
    () =>
      pendentes.filter(
        (item) => calcularDiasAguardando(item.dataEntrada) > regras.diasAtrasoAlerta
      ).length,
    [pendentes, regras.diasAtrasoAlerta]
  );

  const semAvisoCount = useMemo(
    () => pendentes.filter((item) => !item.avisoEnviado).length,
    [pendentes]
  );

  // Marca aviso como enviado (ex: ao abrir WhatsApp ou confirmar manualmente)
  const marcarAvisoEnviado = (encomendaId) => {
    const agora = new Date().toISOString();
    setPendentes((prev) =>
      prev.map((item) =>
        item.id === encomendaId
          ? { ...item, avisoEnviado: true, dataAviso: agora }
          : item
      )
    );
    setModalWhatsApp((prev) =>
      prev && prev.id === encomendaId
        ? { ...prev, avisoEnviado: true, dataAviso: agora }
