import { IS_HEALTH_PORTAL } from '../config';

export const schedulePortalCopy = IS_HEALTH_PORTAL
  ? {
      pageTitle: 'Agenda de atendimentos',
      emptySubtitleBefore: 'Cadastre especialidades em ',
      emptySubtitleAfter: ' antes de configurar horários.',
      emptyLinkLabel: 'Unidades → Especialidades',
      subtitle:
        'Grade semanal, exceções e reservas — os horários com vaga alimentam o agendamento no app Movly.',
      appHint:
        'Estes horários configurados serão os disponíveis para agendamento pelo app movly.saúde.',
      dayViewTitle: 'Atendimentos do dia',
      dayViewLead:
        'Consultas e horários do dia selecionado — ideal para recepção e operação.',
      monthViewTitle: 'Calendário de reservas',
      monthViewLead:
        'Visão mensal das consultas reservadas — clique no dia para ver pacientes e horários.',
      modalityWord: 'especialidade',
      modalityWordCap: 'Especialidade',
      instructorWord: 'profissional',
      instructorWordCap: 'Profissional',
      instructorOptional: 'Profissional (opcional)',
      instructorEmpty: 'Sem profissional',
      repeatHint:
        'Marque os dias em que a mesma faixa (horário, especialidade e vagas) deve se repetir.',
      modalitiesTabSegment: 'modalidades',
    }
  : {
      pageTitle: 'Programação',
      emptySubtitleBefore: 'Cadastre modalidades em ',
      emptySubtitleAfter: ' antes de configurar horários.',
      emptyLinkLabel: 'Unidades → Modalidades',
      subtitle:
        'Visão diária da programação, calendário mensal de reservas, grade semanal e exceções.',
      appHint: '',
      dayViewTitle: 'Programação do dia',
      dayViewLead:
        'Todos os horários e modalidades do dia selecionado — ideal para operação e recepção.',
      monthViewTitle: 'Calendário de reservas',
      monthViewLead:
        'Visão mensal das reservas no app — clique no dia para ver quem vem e em quais horários.',
      modalityWord: 'modalidade',
      modalityWordCap: 'Modalidade',
      instructorWord: 'professor',
      instructorWordCap: 'Professor',
      instructorOptional: 'Professor (opcional)',
      instructorEmpty: 'Sem professor',
      repeatHint:
        'Marque os dias em que a mesma faixa (horário, modalidade e vagas) deve se repetir.',
      modalitiesTabSegment: 'modalidades',
    };

export const dailyPassPortalCopy = IS_HEALTH_PORTAL
  ? {
      pageSubtitle:
        'Preço da consulta avulsa por horário (janela), alinhado à grade da agenda.',
      statusActive: 'Consultas avulsas ativas para venda',
      statusPaused: 'Consultas pausadas',
      statusActiveDetail: 'Pacientes poderão reservar horários disponíveis no app (fase 2).',
      statusPausedDetail: 'Ninguém consegue comprar consulta avulsa até você reativar.',
      toggleAria: 'Ativar venda de consulta avulsa',
      hideIntegral: true,
      rulesLead:
        'Defina valores por dia da semana, faixa de horário e especialidade — coerentes com a agenda.',
      integralTitle: '',
      integralLead: '',
      modalitiesTitle: 'Especialidades nas regras',
      modalitiesLead: 'Selecione especialidades cobertas pelas faixas de preço.',
      emptyModalities: 'Cadastre especialidades em',
      emptyModalitiesLink: 'Unidades → Especialidades',
      patientWord: 'paciente',
    }
  : {
      pageSubtitle:
        'Preço da diária vendida no app (sem benefício corporativo).',
      statusActive: 'Diária ativa para venda',
      statusPaused: 'Diária pausada',
      statusActiveDetail: 'Alunos podem comprar diária para esta unidade no app.',
      statusPausedDetail: 'Ninguém consegue comprar diária até você reativar.',
      toggleAria: 'Ativar venda de diária',
      hideIntegral: false,
      rulesLead: undefined as string | undefined,
      integralTitle: 'Diária integral',
      integralLead:
        'Preço padrão fora das faixas promocionais. Vale o dia inteiro na unidade.',
      modalitiesTitle: 'Modalidades da diária integral',
      modalitiesLead: 'O que o aluno pode usar com a diária integral (fora das faixas).',
      emptyModalities: 'Cadastre modalidades em',
      emptyModalitiesLink: 'Unidades → Modalidades',
      patientWord: 'aluno',
    };