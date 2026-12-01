/**
 * Hub Conversão Itacaré - Store compartilhada da demo interativa
 * Mantém estado sincronizado em localStorage entre index, turista, parceiro e qr.
 */
(function (global) {
  const STORAGE_KEY = 'hub_conversao_itacare_v2';

  function isoDateOffset(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatShortDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}`;
  }

  function createSeedState() {
    return {
      version: 2,
      partner: {
        name: 'Surf Tiririca & Experiências',
        city: 'Itacaré - BA',
        whatsapp: '5573999110000',
        calendarConnected: true,
        calendarEmail: 'agenda@surftiririca.com.br',
        lastSync: 'há 2 min'
      },
      services: [
        {
          id: 'surf-iniciante',
          name: 'Aula de Surf - Tiririca',
          shortName: 'Aula de Surf',
          category: 'Experiência',
          duration: '90 min',
          price: 140,
          deposit: 40,
          capacity: 4,
          location: 'Quiosque Tiririca',
          description: 'Aula iniciante com instrutor local credenciado. Inclui prancha, lycra e briefing de segurança.',
          policy: 'Reagendamento gratuito com até 4h de antecedência em caso de chuva forte ou maré imprópria.',
          slots: ['08:00', '09:30', '11:00', '13:30', '15:00', '16:30'],
          active: true
        },
        {
          id: 'trilha-4-praias',
          name: 'Trilha das 4 Praias + Cachoeira',
          shortName: 'Trilha 4 Praias',
          category: 'Passeio',
          duration: '4h',
          price: 180,
          deposit: 50,
          capacity: 6,
          location: 'Saída Centro / Concha',
          description: 'Engenhoca, Havaizinho, Camboinha e Itacarezinho com parada na Cachoeira do Tijuípe.',
          policy: 'Sinal garante vaga no grupo e guia local. Cancelamento grátis até 12h antes.',
          slots: ['08:30', '13:00'],
          active: true
        },
        {
          id: 'lancha-rio-contas',
          name: 'Passeio de Lancha Rio de Contas',
          shortName: 'Passeio de Lancha',
          category: 'Náutico',
          duration: '3h',
          price: 220,
          deposit: 60,
          capacity: 8,
          location: 'Píer da Orla',
          description: 'Navegação pelo manguezal, parada para banho na cachoeira e pôr do sol no rio.',
          policy: 'Inclui colete, água e marinheiro habilitado. Reembolso integral se houver mau tempo.',
          slots: ['09:00', '14:00'],
          active: true
        },
        {
          id: 'pacote-3-aulas',
          name: 'Promoção: Pacote 3 Aulas de Surf',
          shortName: 'Pacote 3 Aulas',
          category: 'Promoção',
          duration: '3x 90 min',
          price: 360,
          deposit: 90,
          capacity: 4,
          location: 'Praia da Tiririca',
          description: 'Campanha especial para hóspedes: 3 aulas avulsas com 15% de desconto e fotos inclusas.',
          policy: 'Agende a primeira sessão agora e combine as próximas diretamente no check-in.',
          slots: ['08:00', '09:30', '15:00'],
          active: true
        },
        {
          id: 'menu-cabana',
          name: 'Reserva de Mesa & Combo Praia - Cabana Orla',
          shortName: 'Mesa Cabana Orla',
          category: 'Gastronomia',
          duration: '2h',
          price: 120,
          deposit: 30,
          capacity: 6,
          location: 'Praia da Concha',
          description: 'Garanta mesa na sombra com entrada de camarão + 2 drinks ou cocos inclusos no sinal.',
          policy: 'Valor do sinal 100% abatido na conta final. Tolerância de 20 min no horário reservado.',
          slots: ['12:00', '14:00', '19:00', '20:30'],
          active: true
        }
      ],
      qrCodes: [
        {
          slug: 'surf-tiririca-balcao',
          name: 'Balcão Pousada Vila Mar',
          channel: 'Balcão Pousada',
          partnerName: 'Pousada Vila Mar',
          commissionPct: 10,
          destinationType: 'booking',
          destinationServiceId: 'surf-iniciante',
          utmCampaign: 'verao-itacare-2026',
          active: true,
          scans: 28,
          views: 24,
          checkouts: 11
        },
        {
          slug: 'placa-praia-tiririca',
          name: 'Placa Praia da Tiririca',
          channel: 'Placa Externa',
          partnerName: 'Quiosque Tiririca',
          commissionPct: 0,
          destinationType: 'booking',
          destinationServiceId: 'surf-iniciante',
          utmCampaign: 'placa-areia-2026',
          active: true,
          scans: 19,
          views: 15,
          checkouts: 6
        },
        {
          slug: 'recepcao-hostel-concha',
          name: 'Recepção Hostel Concha',
          channel: 'Recepção',
          partnerName: 'Hostel Concha',
          commissionPct: 12,
          destinationType: 'catalog',
          destinationServiceId: 'trilha-4-praias',
          utmCampaign: 'parceria-hostel',
          active: true,
          scans: 15,
          views: 13,
          checkouts: 5
        },
        {
          slug: 'mesa-cabana-orla',
          name: 'Adesivo Mesa Cabana Orla',
          channel: 'Mesa / Bar',
          partnerName: 'Cabana da Concha',
          commissionPct: 8,
          destinationType: 'booking',
          destinationServiceId: 'menu-cabana',
          utmCampaign: 'mesa-orla-2026',
          active: true,
          scans: 11,
          views: 9,
          checkouts: 4
        }
      ],
      blockedSlots: {
        'surf-iniciante|hoje|11:00': true
      },
      bookings: [
        {
          id: 'bk-101',
          voucherCode: 'ITC-2048',
          customerName: 'Marina Silva',
          customerWa: '(73) 99111-2233',
          serviceId: 'surf-iniciante',
          dateKey: 'hoje',
          slot: '09:30',
          qty: 2,
          deposit: 80,
          total: 280,
          qrSlug: 'surf-tiririca-balcao',
          status: 'Confirmada',
          paymentMethod: 'PIX',
          notes: 'Primeira aula, 2 pranchas softboard',
          createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString()
        },
        {
          id: 'bk-102',
          voucherCode: 'ITC-2049',
          customerName: 'João Pedro',
          customerWa: '(11) 98422-1190',
          serviceId: 'surf-iniciante',
          dateKey: 'hoje',
          slot: '13:30',
          qty: 1,
          deposit: 40,
          total: 140,
          qrSlug: 'placa-praia-tiririca',
          status: 'Aguardando PIX',
          paymentMethod: 'WhatsApp',
          notes: 'Vai confirmar sinal no balcão',
          createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString()
        },
        {
          id: 'bk-103',
          voucherCode: 'ITC-2046',
          customerName: 'Ana Costa & Rafa',
          customerWa: '(21) 99740-8821',
          serviceId: 'trilha-4-praias',
          dateKey: 'hoje',
          slot: '08:30',
          qty: 2,
          deposit: 100,
          total: 360,
          qrSlug: 'recepcao-hostel-concha',
          status: 'Check-in feito',
          paymentMethod: 'PIX',
          notes: 'Hóspedes quarto 04',
          createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString()
        },
        {
          id: 'bk-104',
          voucherCode: 'ITC-2050',
          customerName: 'Lucas Ferreira',
          customerWa: '(31) 99201-4430',
          serviceId: 'surf-iniciante',
          dateKey: 'hoje',
          slot: '16:30',
          qty: 2,
          deposit: 80,
          total: 280,
          qrSlug: 'surf-tiririca-balcao',
          status: 'Confirmada',
          paymentMethod: 'PIX',
          notes: '',
          createdAt: new Date(Date.now() - 1000 * 60 * 32).toISOString()
        },
        {
          id: 'bk-105',
          voucherCode: 'ITC-2051',
          customerName: 'Carla Mendes',
          customerWa: '(71) 99812-3044',
          serviceId: 'menu-cabana',
          dateKey: 'hoje',
          slot: '19:00',
          qty: 3,
          deposit: 30,
          total: 120,
          qrSlug: 'mesa-cabana-orla',
          status: 'Confirmada',
          paymentMethod: 'PIX',
          notes: 'Mesa próxima à música',
          createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString()
        },
        {
          id: 'bk-106',
          voucherCode: 'ITC-2052',
          customerName: 'Mateus Oliveira',
          customerWa: '(11) 97123-9901',
          serviceId: 'lancha-rio-contas',
          dateKey: 'amanha',
          slot: '09:00',
          qty: 4,
          deposit: 240,
          total: 880,
          qrSlug: 'recepcao-hostel-concha',
          status: 'Confirmada',
          paymentMethod: 'PIX',
          notes: 'Grupo família',
          createdAt: new Date(Date.now() - 1000 * 60 * 12).toISOString()
        }
      ],
      roadmap: [
        {
          id: 'rm-now-1',
          stage: 'now',
          category: 'Core/QR',
          title: 'QR Fixo com Destino Dinâmico',
          summary: 'Placa ou adesivo impresso não muda; destino, oferta e UTMs são editáveis em segundos no painel.',
          painSolved: 'Elimina reimpressão de materiais quando preço, campanha ou passeio muda.',
          impact: 'Alto • Economia gráfica + agilidade comercial',
          effort: 'Ativo na demo',
          votes: 14,
          votedByUser: false
        },
        {
          id: 'rm-now-2',
          stage: 'now',
          category: 'Turista',
          title: 'Reserva Mobile com Vagas em Tempo Real',
          summary: 'Seleção de serviço, data, horário com contagem de vagas e bloqueio de horários indisponíveis.',
          painSolved: 'Reduz troca infinita de mensagens no WhatsApp para saber disponibilidade.',
          impact: 'Alto • Menos atrito no mobile 3G',
          effort: 'Ativo na demo',
          votes: 12,
          votedByUser: false
        },
        {
          id: 'rm-now-3',
          stage: 'now',
          category: 'Pagamento',
          title: 'Hold PIX + Voucher Digital #ITC',
          summary: 'Reserva temporária com timer, PIX copia-e-cola, fallback WhatsApp e voucher com QR de check-in.',
          painSolved: 'Reduz no-show ao garantir compromisso financeiro antes da atividade.',
          impact: 'Alto • Redução direta de faltas',
          effort: 'Simulado na demo',
          votes: 15,
          votedByUser: false
        },
        {
          id: 'rm-now-4',
          stage: 'now',
          category: 'Analytics',
          title: 'Atribuição por Ponto Físico',
          summary: 'Rastreio de scans, visualizações, início de checkout e conversão por balcão, placa ou pousada.',
          painSolved: 'Mostra exatamente qual local físico traz cliente e receita.',
          impact: 'Alto • Base para comissão justa',
          effort: 'Ativo na demo',
          votes: 11,
          votedByUser: false
        },
        {
          id: 'rm-next-1',
          stage: 'next',
          category: 'Core/QR',
          title: 'Edge Redirect /q/:slug + Postgres Transacional',
          summary: 'Redirecionamento abaixo de 150ms com lock de slot no banco para impedir overbooking simultâneo.',
          painSolved: 'Impede que dois turistas reservem a última vaga ao mesmo tempo.',
          impact: 'Crítico • Confiabilidade de produção',
          effort: 'Sprint 1–2 (1–2 sem)',
          votes: 9,
          votedByUser: false
        },
        {
          id: 'rm-next-2',
          stage: 'next',
          category: 'Pagamento',
          title: 'Gateway PIX Real + Webhook Idempotente',
          summary: 'Cobrança PIX automática (Asaas / Mercado Pago / Woovi) com baixa instantânea e liberação de slot expirado.',
          painSolved: 'Remove conferência manual de comprovante PIX no WhatsApp.',
          impact: 'Alto • Operação automática 24/7',
          effort: 'Sprint 3 (2 sem)',
          votes: 16,
          votedByUser: false
        },
        {
          id: 'rm-next-3',
          stage: 'next',
          category: 'Agenda',
          title: 'Integração Google Calendar (OAuth 2.0)',
          summary: 'Consulta FreeBusy antes de exibir horários e cria evento automático com dados do turista ao confirmar.',
          painSolved: 'Operador continua usando a agenda que já tem no celular.',
          impact: 'Alto • Zero curva de aprendizado',
          effort: 'Sprint 2 (1 sem)',
          votes: 13,
          votedByUser: false
        },
        {
          id: 'rm-next-4',
          stage: 'next',
          category: 'Turista',
          title: 'Disparo Automático de Voucher no WhatsApp',
          summary: 'Confirmação e lembrete 2h antes enviados automaticamente para o turista e resumo diário ao operador.',
          painSolved: 'Turista não perde o horário nem o ponto de encontro.',
          impact: 'Médio-Alto • Experiência sem ruído',
          effort: 'Sprint 4 (1 sem)',
          votes: 10,
          votedByUser: false
        },
        {
          id: 'rm-exp-1',
          stage: 'expansion',
          category: 'Rede/Parceiros',
          title: 'Comissionamento Automático para Pousadas',
          summary: 'Extrato mensal e split automático de comissão por reserva originada no QR da recepção ou quarto.',
          painSolved: 'Transforma indicação informal de recepção em canal recorrente auditável.',
          impact: 'Alto • Efeito rede em Itacaré',
          effort: 'v1.2 • Pós-piloto',
          votes: 18,
          votedByUser: false
        },
        {
          id: 'rm-exp-2',
          stage: 'expansion',
          category: 'Agenda',
          title: 'Multi-instrutores & Gestão de Recursos',
          summary: 'Controle de disponibilidade por guia, prancha, embarcação ou instrutor com alocação automática.',
          painSolved: 'Permite escalar escolas e agências com mais de uma equipe simultânea.',
          impact: 'Médio-Alto • Ticket médio maior',
          effort: 'v1.2 • Pós-piloto',
          votes: 8,
          votedByUser: false
        },
        {
          id: 'rm-exp-3',
          stage: 'expansion',
          category: 'Core/QR',
          title: 'Leitor de Check-in Offline (PWA)',
          summary: 'Operador valida o QR do voucher na praia ou píer mesmo com sinal 3G fraco e sincroniza depois.',
          painSolved: 'Evita fila e falha de conferência em praias com sinal instável.',
          impact: 'Médio • Resiliência de campo',
          effort: 'v1.2 • Pós-piloto',
          votes: 7,
          votedByUser: false
        },
        {
          id: 'rm-exp-4',
          stage: 'expansion',
          category: 'Analytics',
          title: 'Regras de Clima / Maré & Cupons por QR',
          summary: 'Troca automática do destino do QR em dias de chuva (plano B indoor) e cupons exclusivos por local.',
          painSolved: 'Mantém conversão mesmo quando o tempo muda de repente na Costa do Cacau.',
          impact: 'Médio-Alto • Conversão contextual',
          effort: 'v1.2 • Pós-piloto',
          votes: 9,
          votedByUser: false
        },
        {
          id: 'rm-fut-1',
          stage: 'future',
          category: 'Turista',
          title: 'Multi-idioma Nativo (PT / EN / ES)',
          summary: 'Detecção automática do idioma do celular do turista com tradução de serviços, políticas e voucher.',
          painSolved: 'Atende estrangeiros em Itacaré sem depender de inglês da equipe.',
          impact: 'Alto • Público internacional',
          effort: 'v2.0 • Escala',
          votes: 11,
          votedByUser: false
        },
        {
          id: 'rm-fut-2',
          stage: 'future',
          category: 'Agenda',
          title: 'Cardápio QR Dinâmico + Fila de Mesa',
          summary: 'Módulo para cabanas e restaurantes com menu ultra-leve, fila digital e sinal para mesas disputadas.',
          painSolved: 'Atende ICP 3 (gastronomia) com a mesma infraestrutura de QR fixo.',
          impact: 'Alto • Expansão de mercado',
          effort: 'v2.0 • Escala',
          votes: 10,
          votedByUser: false
        },
        {
          id: 'rm-fut-3',
          stage: 'future',
          category: 'Rede/Parceiros',
          title: 'Passaporte & Roteiro Local Itacaré',
          summary: 'Mini-hub de bairro/pousada conectando hospedagem + passeio + transfer + jantar em um único QR.',
          painSolved: 'Aumenta vendas cruzadas entre parceiros da cidade sem depender de OTAs.',
          impact: 'Transformacional • Ecossistema local',
          effort: 'v2.0 • Escala',
          votes: 14,
          votedByUser: false
        },
        {
          id: 'rm-fut-4',
          stage: 'future',
          category: 'Analytics',
          title: 'Pós-experiência + Impulsionador de Reviews Google',
          summary: 'Mensagem automática após o check-in convidando o turista satisfeito a avaliar no Google Maps.',
          painSolved: 'Fortalece reputação orgânica dos parceiros locais com prova social real.',
          impact: 'Médio-Alto • Retenção do parceiro',
          effort: 'v2.0 • Escala',
          votes: 12,
          votedByUser: false
        }
      ]
    };
  }

  function load() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        save(seed);
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.services || !parsed.qrCodes || !parsed.roadmap) {
        const seed = createSeedState();
        save(seed);
        return seed;
      }
      return parsed;
    } catch (e) {
      return createSeedState();
    }
  }

  function save(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in restricted modes
    }
    return state;
  }

  function reset() {
    const seed = createSeedState();
    save(seed);
    return seed;
  }

  function formatBRL(val) {
    const num = Number(val || 0);
    return 'R$ ' + num.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDateOptions() {
    return [
      { key: 'hoje', label: 'Hoje', sub: formatShortDate(0), iso: isoDateOffset(0) },
      { key: 'amanha', label: 'Amanhã', sub: formatShortDate(1), iso: isoDateOffset(1) },
      { key: 'depois', label: 'Em 2 dias', sub: formatShortDate(2), iso: isoDateOffset(2) }
    ];
  }

  function getDateLabel(key) {
    const found = getDateOptions().find((d) => d.key === key);
    return found ? `${found.label} (${found.sub})` : key;
  }

  function getService(state, serviceId) {
    return state.services.find((s) => s.id === serviceId) || state.services[0];
  }

  function getQr(state, slug) {
    return state.qrCodes.find((q) => q.slug === slug) || state.qrCodes[0];
  }

  function isSlotBlocked(state, serviceId, dateKey, slot) {
    return Boolean(state.blockedSlots && state.blockedSlots[`${serviceId}|${dateKey}|${slot}`]);
  }

  function getBookedQty(state, serviceId, dateKey, slot) {
    return state.bookings
      .filter(
        (b) =>
          b.serviceId === serviceId &&
          b.dateKey === dateKey &&
          b.slot === slot &&
          b.status !== 'Cancelada'
      )
      .reduce((acc, b) => acc + Number(b.qty || 1), 0);
  }

  function getRemainingSpots(state, serviceId, dateKey, slot) {
    if (isSlotBlocked(state, serviceId, dateKey, slot)) return 0;
    const svc = getService(state, serviceId);
    if (!svc) return 0;
    return Math.max(0, Number(svc.capacity || 4) - getBookedQty(state, serviceId, dateKey, slot));
  }

  function toggleSlotBlocked(serviceId, dateKey, slot) {
    const state = load();
    if (!state.blockedSlots) state.blockedSlots = {};
    const key = `${serviceId}|${dateKey}|${slot}`;
    if (state.blockedSlots[key]) {
      delete state.blockedSlots[key];
    } else {
      state.blockedSlots[key] = true;
    }
    save(state);
    return Boolean(state.blockedSlots[key]);
  }

  function recordScan(slug, count) {
    const state = load();
    const qr = state.qrCodes.find((q) => q.slug === slug);
    if (qr) {
      qr.scans = (qr.scans || 0) + (count || 1);
      save(state);
    }
    return state;
  }

  function recordView(slug) {
    const state = load();
    const qr = state.qrCodes.find((q) => q.slug === slug);
    if (qr) {
      qr.views = (qr.views || 0) + 1;
      save(state);
    }
    return state;
  }

  function recordCheckoutStart(slug) {
    const state = load();
    const qr = state.qrCodes.find((q) => q.slug === slug);
    if (qr) {
      qr.checkouts = (qr.checkouts || 0) + 1;
      save(state);
    }
    return state;
  }

  function createBooking(payload) {
    const state = load();
    const svc = getService(state, payload.serviceId);
    const qty = Math.max(1, Number(payload.qty || 1));
    const rem = getRemainingSpots(state, svc.id, payload.dateKey, payload.slot);
    if (rem < qty) {
      return { ok: false, error: 'Vagas insuficientes neste horário. Escolha outro slot.' };
    }

    const codeNum = 2053 + state.bookings.length + Math.floor(Math.random() * 40);
    const voucherCode = `ITC-${codeNum}`;
    const booking = {
      id: 'bk-' + Date.now(),
      voucherCode,
      customerName: String(payload.customerName || 'Turista').trim(),
      customerWa: String(payload.customerWa || '').trim(),
      serviceId: svc.id,
      dateKey: payload.dateKey || 'hoje',
      slot: payload.slot,
      qty,
      deposit: Number(svc.deposit) * qty,
      total: Number(svc.price) * qty,
      qrSlug: payload.qrSlug || state.qrCodes[0].slug,
      status: payload.status || 'Confirmada',
      paymentMethod: payload.paymentMethod || 'PIX',
      notes: String(payload.notes || '').trim(),
      createdAt: new Date().toISOString()
    };

    state.bookings.unshift(booking);
    save(state);
    return { ok: true, booking, state };
  }

  function updateBookingStatus(bookingId, newStatus) {
    const state = load();
    const bk = state.bookings.find((b) => b.id === bookingId);
    if (bk) {
      bk.status = newStatus;
      save(state);
    }
    return state;
  }

  function updateQr(slug, patch) {
    const state = load();
    const qr = state.qrCodes.find((q) => q.slug === slug);
    if (qr) {
      Object.assign(qr, patch);
      save(state);
    }
    return state;
  }

  function addQr(data) {
    const state = load();
    const rawSlug = String(data.slug || data.name || 'novo-qr')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    let slug = rawSlug || 'qr-' + Date.now();
    if (state.qrCodes.some((q) => q.slug === slug)) {
      slug = `${slug}-${Math.floor(Math.random() * 90 + 10)}`;
    }
    const item = {
      slug,
      name: data.name || 'Novo Ponto QR',
      channel: data.channel || 'Balcão',
      partnerName: data.partnerName || data.name || 'Parceiro Local',
      commissionPct: Number(data.commissionPct || 0),
      destinationType: data.destinationType || 'booking',
      destinationServiceId: data.destinationServiceId || state.services[0].id,
      utmCampaign: data.utmCampaign || 'piloto-itacare',
      active: true,
      scans: 1,
      views: 0,
      checkouts: 0
    };
    state.qrCodes.push(item);
    save(state);
    return item;
  }

  function updateService(serviceId, patch) {
    const state = load();
    const svc = state.services.find((s) => s.id === serviceId);
    if (svc) {
      Object.assign(svc, patch);
      save(state);
    }
    return state;
  }

  function addService(data) {
    const state = load();
    const id =
      String(data.name || 'servico')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
      '-' +
      Math.floor(Math.random() * 90 + 10);
    const svc = {
      id,
      name: data.name || 'Nova Experiência',
      shortName: data.shortName || data.name || 'Nova Experiência',
      category: data.category || 'Experiência',
      duration: data.duration || '2h',
      price: Number(data.price || 150),
      deposit: Number(data.deposit || 40),
      capacity: Number(data.capacity || 4),
      location: data.location || 'Itacaré',
      description: data.description || 'Experiência local agendável com confirmação rápida via Hub.',
      policy: 'Reagendamento flexível mediante aviso prévio.',
      slots: (data.slots && data.slots.length ? data.slots : ['09:00', '14:00', '16:00']),
      active: true
    };
    state.services.push(svc);
    save(state);
    return svc;
  }

  function toggleRoadmapVote(itemId) {
    const state = load();
    const item = state.roadmap.find((r) => r.id === itemId);
    if (item) {
      if (item.votedByUser) {
        item.votes = Math.max(0, (item.votes || 0) - 1);
        item.votedByUser = false;
      } else {
        item.votes = (item.votes || 0) + 1;
        item.votedByUser = true;
      }
      save(state);
    }
    return state;
  }

  function moveRoadmapStage(itemId, newStage) {
    const state = load();
    const item = state.roadmap.find((r) => r.id === itemId);
    if (item) {
      item.stage = newStage;
      save(state);
    }
    return state;
  }

  function addRoadmapItem(data) {
    const state = load();
    const item = {
      id: 'rm-custom-' + Date.now(),
      stage: data.stage || 'next',
      category: data.category || 'Core/QR',
      title: String(data.title || '').trim(),
      summary: String(data.summary || '').trim(),
      painSolved: String(data.painSolved || 'Solicitação capturada durante apresentação com parceiro local.').trim(),
      impact: data.impact || 'Validar no piloto',
      effort: data.effort || 'A definir',
      votes: 1,
      votedByUser: true,
      custom: true
    };
    state.roadmap.unshift(item);
    save(state);
    return item;
  }

  function getMetrics(state) {
    const s = state || load();
    const totalScans = s.qrCodes.reduce((a, q) => a + (q.scans || 0), 0);
    const totalViews = s.qrCodes.reduce((a, q) => a + (q.views || 0), 0);
    const totalCheckouts = s.qrCodes.reduce((a, q) => a + (q.checkouts || 0), 0);
    const validBookings = s.bookings.filter((b) => b.status !== 'Cancelada');
    const confirmedBookings = validBookings.filter(
      (b) => b.status === 'Confirmada' || b.status === 'Check-in feito'
    );
    const pendingBookings = validBookings.filter((b) => b.status === 'Aguardando PIX');
    const depositRevenue = confirmedBookings.reduce((a, b) => a + Number(b.deposit || 0), 0);
    const projectedTotal = validBookings.reduce((a, b) => a + Number(b.total || 0), 0);
    const conversionPct = totalScans > 0 ? ((validBookings.length / totalScans) * 100).toFixed(1) : '0.0';
    return {
      totalScans,
      totalViews,
      totalCheckouts,
      totalBookings: validBookings.length,
      confirmedCount: confirmedBookings.length,
      pendingCount: pendingBookings.length,
      depositRevenue,
      projectedTotal,
      conversionPct,
      activeQrs: s.qrCodes.filter((q) => q.active).length
    };
  }

  function downloadICS(booking, service, qr) {
    const dateOpt = getDateOptions().find((d) => d.key === booking.dateKey) || getDateOptions()[0];
    const [hh, mm] = String(booking.slot || '09:00').split(':');
    const startCompact = dateOpt.iso.replace(/-/g, '') + 'T' + (hh || '09') + (mm || '00') + '00';
    const endHour = String(Math.min(23, Number(hh || 9) + 2)).padStart(2, '0');
    const endCompact = dateOpt.iso.replace(/-/g, '') + 'T' + endHour + (mm || '00') + '00';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hub Conversao Itacare//PT-BR',
      'BEGIN:VEVENT',
      `UID:${booking.voucherCode}@hub.itacare.app`,
      `DTSTAMP:${startCompact}`,
      `DTSTART:${startCompact}`,
      `DTEND:${endCompact}`,
      `SUMMARY:${service.name} (${booking.voucherCode})`,
      `LOCATION:${service.location} - Itacare/BA`,
      `DESCRIPTION:Reserva para ${booking.qty} pessoa(s). Sinal pago: ${formatBRL(booking.deposit)}. Origem QR: ${qr.name}.`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voucher-${booking.voucherCode.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /**
   * Renderiza o Quadro de Roadmap interativo dentro de qualquer container
   * (usado tanto na Home/Hub quanto na aba Roadmap do Painel Parceiro).
   */
  function mountRoadmapBoard(containerId, options) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const opts = Object.assign({ onUpdate: null, compact: false }, options || {});
    let activeCategory = 'Todos';
    let searchTerm = '';
    let selectedItemId = null;

    const stages = [
      {
        key: 'now',
        title: 'Agora • Demo / Piloto',
        subtitle: 'Validável hoje com parceiros',
        badgeClass: 'text-bg-success',
        dotColor: '#10b981'
      },
      {
        key: 'next',
        title: 'Próximo • v1.1 Produção',
        subtitle: 'Infra real (Sprints 1–4)',
        badgeClass: 'text-bg-primary',
        dotColor: '#0f766e'
      },
      {
        key: 'expansion',
        title: 'Expansão • v1.2 Rede',
        subtitle: 'Escala local & comissões',
        badgeClass: 'text-bg-warning',
        dotColor: '#f59e0b'
      },
      {
        key: 'future',
        title: 'Futuro • v2.0 Ecossistema',
        subtitle: 'Multi-vertical & inteligência',
        badgeClass: 'text-bg-dark',
        dotColor: '#6366f1'
      }
    ];

    const categories = ['Todos', 'Core/QR', 'Pagamento', 'Agenda', 'Turista', 'Analytics', 'Rede/Parceiros'];

    function render() {
      const state = load();
      const items = state.roadmap || [];

      const filtered = items.filter((item) => {
        const matchCat = activeCategory === 'Todos' || item.category === activeCategory;
        const q = searchTerm.trim().toLowerCase();
        const matchSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      const totalVotes = items.reduce((a, b) => a + (b.votes || 0), 0);

      root.innerHTML = `
        <div class="roadmap-shell">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div class="d-flex flex-wrap gap-1 align-items-center">
              ${categories
                .map(
                  (c) => `
                <button type="button" class="btn btn-sm ${
                  activeCategory === c ? 'btn-brand' : 'btn-outline-secondary'
                } rounded-pill px-3" data-rm-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>
              `
                )
                .join('')}
            </div>
            <div class="d-flex flex-wrap gap-2 align-items-center">
              <div class="input-group input-group-sm" style="width: 210px;">
                <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
                <input type="text" class="form-control" placeholder="Filtrar features..." value="${escapeHtml(
                  searchTerm
                )}" data-rm-search>
              </div>
              <button type="button" class="btn btn-sm btn-brand" data-rm-open-add>
                <i class="bi bi-plus-lg me-1"></i>Sugerir no quadro
              </button>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-3 small text-secondary mb-3">
            <span><i class="bi bi-layers me-1 text-brand"></i><strong>${items.length}</strong> capacidades mapeadas</span>
            <span><i class="bi bi-hand-thumbs-up me-1 text-brand"></i><strong>${totalVotes}</strong> votos de interesse</span>
            <span class="d-none d-md-inline"><i class="bi bi-info-circle me-1"></i>Clique em um card para detalhes ou vote nas prioridades com o parceiro</span>
          </div>

          <div class="row g-3 roadmap-columns">
            ${stages
              .map((st) => {
                const colItems = filtered
                  .filter((i) => i.stage === st.key)
                  .sort((a, b) => (b.votes || 0) - (a.votes || 0));
                return `
                  <div class="col-md-6 col-xl-3">
                    <div class="roadmap-col h-100">
                      <div class="roadmap-col-head">
                        <div class="d-flex justify-content-between align-items-center">
                          <span class="fw-bold small d-flex align-items-center gap-2">
                            <span class="rm-dot" style="background:${st.dotColor}"></span>
                            ${escapeHtml(st.title)}
                          </span>
                          <span class="badge rounded-pill text-bg-light border text-dark">${colItems.length}</span>
                        </div>
                        <div class="text-secondary" style="font-size:.73rem;margin-top:2px;">${escapeHtml(st.subtitle)}</div>
                      </div>
                      <div class="roadmap-col-body">
                        ${
                          colItems.length === 0
                            ? '<div class="text-center text-secondary small py-4 border rounded-3 bg-white">Nenhum item neste filtro.</div>'
                            : colItems
                                .map(
                                  (item) => `
                                <div class="roadmap-card" data-rm-inspect="${escapeHtml(item.id)}">
                                  <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                                    <span class="badge bg-brand-soft text-brand">${escapeHtml(item.category)}</span>
                                    <span class="small text-secondary" style="font-size:.7rem;">${escapeHtml(item.effort)}</span>
                                  </div>
                                  <div class="fw-semibold small mb-1 text-dark">${escapeHtml(item.title)}</div>
                                  <div class="text-secondary mb-2" style="font-size:.76rem;line-height:1.4;">${escapeHtml(
                                    item.summary
                                  )}</div>
                                  <div class="d-flex justify-content-between align-items-center pt-2 border-top">
                                    <span class="text-secondary" style="font-size:.7rem;">${
                                      item.custom ? '<i class="bi bi-stars text-warning me-1"></i>Sugestão' : escapeHtml(item.impact.split('•')[0].trim())
                                    }</span>
                                    <button type="button" class="btn btn-xs ${
                                      item.votedByUser ? 'btn-brand' : 'btn-outline-secondary'
                                    } py-0 px-2 rounded-pill" style="font-size:.72rem;" data-rm-vote="${escapeHtml(item.id)}" title="Votar nesta feature">
                                      <i class="bi bi-hand-thumbs-up${item.votedByUser ? '-fill' : ''} me-1"></i>${item.votes || 0}
                                    </button>
                                  </div>
                                </div>
                              `
                                )
                                .join('')
                        }
                      </div>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- Modal Inspecionar Feature -->
        <div class="modal fade" id="${containerId}_inspectModal" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 shadow-lg rounded-4">
              <div class="modal-header border-bottom">
                <div>
                  <div class="small text-brand fw-bold text-uppercase" id="${containerId}_mCat"></div>
                  <h5 class="modal-title fw-bold" id="${containerId}_mTitle"></h5>
                </div>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div class="modal-body">
                <p class="small text-secondary mb-3" id="${containerId}_mSummary"></p>
                <div class="bg-light rounded-3 p-3 mb-3 small">
                  <div class="mb-2"><strong>Dor que resolve:</strong> <span id="${containerId}_mPain" class="text-secondary"></span></div>
                  <div class="mb-2"><strong>Impacto esperado:</strong> <span id="${containerId}_mImpact" class="text-secondary"></span></div>
                  <div><strong>Horizonte / Esforço:</strong> <span id="${containerId}_mEffort" class="text-secondary"></span></div>
                </div>
                <label class="form-label small fw-semibold">Mover coluna no quadro (simulação)</label>
                <select class="form-select form-select-sm" id="${containerId}_mStage">
                  ${stages.map((s) => `<option value="${s.key}">${escapeHtml(s.title)}</option>`).join('')}
                </select>
              </div>
              <div class="modal-footer border-top justify-content-between">
                <button type="button" class="btn btn-outline-secondary btn-sm" id="${containerId}_mVoteBtn"></button>
                <button type="button" class="btn btn-brand btn-sm" data-bs-dismiss="modal">Concluir</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal Sugerir Feature -->
        <div class="modal fade" id="${containerId}_addModal" tabindex="-1">
          <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content border-0 shadow-lg rounded-4">
              <div class="modal-header border-bottom">
                <h5 class="modal-title fw-bold"><i class="bi bi-lightbulb text-brand me-2"></i>Adicionar ao Quadro de Roadmap</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <form id="${containerId}_addForm">
                <div class="modal-body">
                  <div class="mb-2">
                    <label class="form-label small fw-semibold">Nome da funcionalidade *</label>
                    <input type="text" class="form-control" name="title" required placeholder="Ex.: Alerta de maré / integração Airbnb">
                  </div>
                  <div class="row g-2 mb-2">
                    <div class="col-6">
                      <label class="form-label small fw-semibold">Coluna</label>
                      <select class="form-select form-select-sm" name="stage">
                        <option value="next" selected>Próximo (v1.1)</option>
                        <option value="expansion">Expansão (v1.2)</option>
                        <option value="future">Visão Futura (v2.0)</option>
                        <option value="now">Agora (MVP)</option>
                      </select>
                    </div>
                    <div class="col-6">
                      <label class="form-label small fw-semibold">Área</label>
                      <select class="form-select form-select-sm" name="category">
                        ${categories
                          .filter((c) => c !== 'Todos')
                          .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
                          .join('')}
                      </select>
                    </div>
                  </div>
                  <div class="mb-2">
                    <label class="form-label small fw-semibold">Descrição curta *</label>
                    <textarea class="form-control" name="summary" rows="2" required placeholder="O que essa feature entrega na prática?"></textarea>
                  </div>
                  <div>
                    <label class="form-label small fw-semibold">Dor / pedido do parceiro (opcional)</label>
                    <input type="text" class="form-control form-control-sm" name="painSolved" placeholder="Ex.: Pousada Vila Mar pediu relatório semanal por email">
                  </div>
                </div>
                <div class="modal-footer border-top">
                  <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-dismiss="modal">Cancelar</button>
                  <button type="submit" class="btn btn-brand btn-sm"><i class="bi bi-check2 me-1"></i>Adicionar ao quadro</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `;

      // Bind category filters
      root.querySelectorAll('[data-rm-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCategory = btn.getAttribute('data-rm-cat');
          render();
        });
      });

      // Bind search
      const searchInput = root.querySelector('[data-rm-search]');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchTerm = e.target.value;
          const pos = e.target.selectionStart;
          render();
          const newInput = root.querySelector('[data-rm-search]');
          if (newInput) {
            newInput.focus();
            newInput.setSelectionRange(pos, pos);
          }
        });
      }

      // Bind vote buttons
      root.querySelectorAll('[data-rm-vote]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleRoadmapVote(btn.getAttribute('data-rm-vote'));
          render();
          if (opts.onUpdate) opts.onUpdate();
        });
      });

      // Bind inspect cards
      root.querySelectorAll('[data-rm-inspect]').forEach((card) => {
        card.addEventListener('click', () => {
          selectedItemId = card.getAttribute('data-rm-inspect');
          const curState = load();
          const item = curState.roadmap.find((r) => r.id === selectedItemId);
          if (!item) return;

          document.getElementById(`${containerId}_mCat`).textContent = item.category;
          document.getElementById(`${containerId}_mTitle`).textContent = item.title;
          document.getElementById(`${containerId}_mSummary`).textContent = item.summary;
          document.getElementById(`${containerId}_mPain`).textContent = item.painSolved || '-';
          document.getElementById(`${containerId}_mImpact`).textContent = item.impact || '-';
          document.getElementById(`${containerId}_mEffort`).textContent = item.effort || '-';

          const stageSel = document.getElementById(`${containerId}_mStage`);
          stageSel.value = item.stage;
          stageSel.onchange = () => {
            moveRoadmapStage(item.id, stageSel.value);
            render();
            if (opts.onUpdate) opts.onUpdate();
          };

          const voteBtn = document.getElementById(`${containerId}_mVoteBtn`);
          const syncVoteBtn = (it) => {
            voteBtn.className = `btn btn-sm ${it.votedByUser ? 'btn-brand' : 'btn-outline-secondary'}`;
            voteBtn.innerHTML = `<i class="bi bi-hand-thumbs-up${it.votedByUser ? '-fill' : ''} me-1"></i>Prioridade (${it.votes || 0})`;
          };
          syncVoteBtn(item);
          voteBtn.onclick = () => {
            const updated = toggleRoadmapVote(item.id);
            const updatedItem = updated.roadmap.find((r) => r.id === item.id);
            if (updatedItem) syncVoteBtn(updatedItem);
            render();
            if (opts.onUpdate) opts.onUpdate();
          };

          if (global.bootstrap && global.bootstrap.Modal) {
            global.bootstrap.Modal.getOrCreateInstance(document.getElementById(`${containerId}_inspectModal`)).show();
          }
        });
      });

      // Bind add modal
      const openAddBtn = root.querySelector('[data-rm-open-add]');
      if (openAddBtn) {
        openAddBtn.addEventListener('click', () => {
          if (global.bootstrap && global.bootstrap.Modal) {
            global.bootstrap.Modal.getOrCreateInstance(document.getElementById(`${containerId}_addModal`)).show();
          }
        });
      }

      const addForm = document.getElementById(`${containerId}_addForm`);
      if (addForm) {
        addForm.onsubmit = (e) => {
          e.preventDefault();
          const fd = new FormData(addForm);
          addRoadmapItem({
            title: fd.get('title'),
            stage: fd.get('stage'),
            category: fd.get('category'),
            summary: fd.get('summary'),
            painSolved: fd.get('painSolved')
          });
          if (global.bootstrap && global.bootstrap.Modal) {
            const m = global.bootstrap.Modal.getInstance(document.getElementById(`${containerId}_addModal`));
            if (m) m.hide();
          }
          render();
          if (opts.onUpdate) opts.onUpdate();
        };
      }
    }

    render();
    return { refresh: render };
  }

  global.HubStore = {
    STORAGE_KEY,
    load,
    save,
    reset,
    formatBRL,
    escapeHtml,
    getDateOptions,
    getDateLabel,
    getService,
    getQr,
    isSlotBlocked,
    getBookedQty,
    getRemainingSpots,
    toggleSlotBlocked,
    recordScan,
    recordView,
    recordCheckoutStart,
    createBooking,
    updateBookingStatus,
    updateQr,
    addQr,
    updateService,
    addService,
    toggleRoadmapVote,
    moveRoadmapStage,
    addRoadmapItem,
    getMetrics,
    downloadICS,
    mountRoadmapBoard
  };
})(window);
