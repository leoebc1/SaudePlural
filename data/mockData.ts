export const profissionais = [
  {
    id: '1',
    nome: 'Dr. Carlos Silva',
    especialidade: 'Enfermeiro Chefe',
    email: 'carlos.silva@saude.gov.br',
    telefone: '(11) 99999-9999',
    crm: 'ENF-12345',
    foto: 'https://i.pravatar.cc/150?img=1',
  },
];

export const pacientes = [
  {
    id: '1',
    nome: 'Maria Santos',
    idade: 65,
    cpf: '123.456.789-00',
    telefone: '(11) 98888-7777',
    email: 'maria.santos@gmail.com',
    endereco: 'Rua das Flores, 123 - São Paulo, SP',
    tipoSanguineo: 'O+',
    alergias: ['Penicilina', 'Dipirona'],
    condicoes: ['Hipertensão', 'Diabetes Tipo 2'],
    medicamentos: ['Losartana 50mg', 'Metformina 850mg'],
    historico: [
      {
        data: '15/11/2024',
        descricao: 'Consulta de rotina - Pressão arterial controlada',
        profissional: 'Dr. Carlos Silva',
      },
      {
        data: '10/10/2024',
        descricao: 'Ajuste de medicação para diabetes',
        profissional: 'Dr. Carlos Silva',
      },
    ],
    proximaConsulta: '20/12/2024 14:30',
    foto: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: '2',
    nome: 'João Oliveira',
    idade: 42,
    cpf: '987.654.321-00',
    telefone: '(11) 97777-6666',
    email: 'joao.oliveira@hotmail.com',
    endereco: 'Av. Paulista, 1000 - São Paulo, SP',
    tipoSanguineo: 'A+',
    alergias: ['Iodo'],
    condicoes: ['Asma'],
    medicamentos: ['Salbutamol'],
    historico: [
      {
        data: '12/11/2024',
        descricao: 'Crise asmática - Medicamento ajustado',
        profissional: 'Dr. Carlos Silva',
      },
    ],
    proximaConsulta: '05/12/2024 10:00',
    foto: 'https://i.pravatar.cc/150?img=8',
  },
  // Adicione mais 8 pacientes...
];

export const consultas = [
  {
    id: '1',
    pacienteId: '1',
    pacienteNome: 'Maria Santos',
    data: '20/12/2024',
    hora: '14:30',
    tipo: 'Consulta de Rotina',
    status: 'agendada', // agendada, realizada, cancelada
    local: 'Clínica Central',
    observacoes: 'Verificar controle glicêmico',
  },
  {
    id: '2',
    pacienteId: '2',
    pacienteNome: 'João Oliveira',
    data: '05/12/2024',
    hora: '10:00',
    tipo: 'Acompanhamento',
    status: 'agendada',
    local: 'Clínica Central',
    observacoes: 'Avaliar função pulmonar',
  },
  // Adicione mais consultas...
];

export const metricas = {
  totalPacientes: 25,
  consultasHoje: 3,
  consultasSemana: 15,
  pacientesNovos: 2,
};

// Funções para manipular dados
export const adicionarPaciente = (novoPaciente: any) => {
  pacientes.push({ id: (pacientes.length + 1).toString(), ...novoPaciente });
};

export const adicionarConsulta = (novaConsulta: any) => {
  consultas.push({ id: (consultas.length + 1).toString(), ...novaConsulta });
};