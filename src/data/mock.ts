export const usuariosMock = [
  { id:1, nome:"João Silva", cpf:"12345678900", email:"joao.admin@saude.gov.br", senha:"123456", perfil:"Admin", situacao:"ativo" },
  { id:2, nome:"Maria Souza Santos", cpf:"22222222222", email:"maria.enf@saude.gov.br", senha:"123", perfil:"Enfermeiro", unidade:"UPA Anita", situacao:"ativo" },
  { id:3, nome:"Carlos Lima", cpf:"33333333333", email:"carlos.ger@saude.gov.br", senha:"123", perfil:"Gestor", situacao:"ativo" },
  { id:4, nome:"Ana Costa", cpf:"44444444444", email:"ana.dig@saude.gov.br", senha:"123", perfil:"Digitador", situacao:"inativo" }
];

export const formulatiosMock = [
  {
    id:1, mcv:"2024001",
    paciente:"Pedro Henrique Alves",
    cpf:"111.111.111-01", nascimento:"1990-03-15",
    telefone:"(16) 99999-0001",
    unidade:"UPA Anita",
    dataNotificacao:"2025-06-10",
    tipoAcidente:"mordedura", especieAnimal:"cão",
    localLesao:"membros inferiores",
    tipoExposicao:"profunda",
    animalLocalizado:true, animalDomiciliado:true,
    status:"enviado",
    esquemaVacinal:{
      d0:{ prevista:"2025-06-10", real:"2025-06-10", status:"aplicada" },
      d3:{ prevista:"2025-06-13", real:"2025-06-13", status:"aplicada" },
      d7:{ prevista:"2025-06-17", real:null, status:"pendente" },
      d14:{ prevista:"2025-06-24", real:null, status:"pendente" }
    },
    indicacaoSoro: false
  },
  {
    id:2, mcv:"2024002",
    paciente:"Fernanda Oliveira",
    cpf:"111.111.111-02", nascimento:"1985-07-22",
    telefone:"(16) 99999-0002",
    unidade:"Hospital Infantil",
    dataNotificacao:"2025-05-01",
    tipoAcidente:"arranhão", especieAnimal:"gato",
    localLesao:"membros superiores",
    tipoExposicao:"superficial",
    animalLocalizado:true, animalDomiciliado:true,
    status:"finalizado",
    esquemaVacinal:{
      d0:{ prevista:"2025-05-01", real:"2025-05-01", status:"aplicada" },
      d3:{ prevista:"2025-05-04", real:"2025-05-04", status:"aplicada" },
      d7:{ prevista:"2025-05-08", real:"2025-05-08", status:"aplicada" },
      d14:{ prevista:"2025-05-15", real:"2025-05-15", status:"aplicada" }
    },
    indicacaoSoro: false
  },
  {
    id:3, mcv:"2024003",
    paciente:"Bruno Santos",
    cpf:"111.111.111-03", nascimento:"2000-11-05",
    telefone:"(16) 99999-0003",
    unidade:"UPA Anita",
    dataNotificacao:"2025-06-01",
    tipoAcidente:"mordedura", especieAnimal:"cão",
    localLesao:"cabeça-pescoço",
    tipoExposicao:"profunda",
    animalLocalizado:false, animalDomiciliado:false,
    status:"enviado",
    esquemaVacinal:{
      d0:{ prevista:"2025-06-01", real:"2025-06-01", status:"aplicada" },
      d3:{ prevista:"2025-06-04", real:null, status:"atrasada" },
      d7:{ prevista:"2025-06-08", real:null, status:"atrasada" },
      d14:{ prevista:"2025-06-15", real:null, status:"pendente" }
    },
    indicacaoSoro: false
  },
  {
    id:4, mcv:"2024004",
    paciente:"Camila Rodrigues",
    cpf:"111.111.111-04", nascimento:"1995-02-18",
    telefone:"(16) 99999-0004",
    unidade:"UPA Anita",
    dataNotificacao:"2025-06-20",
    tipoAcidente:"lambedura", especieAnimal:"morcego",
    localLesao:"membros superiores",
    tipoExposicao:"superficial",
    animalLocalizado:false, animalDomiciliado:false,
    status:"rascunho",
    esquemaVacinal:{
      d0:{ prevista:"2025-06-20", real:null, status:"pendente" },
      d3:{ prevista:"2025-06-23", real:null, status:"pendente" },
      d7:{ prevista:"2025-06-27", real:null, status:"pendente" },
      d14:{ prevista:"2025-07-04", real:null, status:"pendente" }
    },
    indicacaoSoro: true
  },
  {
    id:5, mcv:"2024005",
    paciente:"Lucas Mendes",
    cpf:"111.111.111-05", nascimento:"1978-09-30",
    telefone:"(16) 99999-0005",
    unidade:"Hospital Infantil",
    dataNotificacao:"2025-05-20",
    tipoAcidente:"mordedura", especieAnimal:"cão",
    localLesao:"tronco", tipoExposicao:"profunda",
    animalLocalizado:true, animalDomiciliado:true,
    status:"finalizado",
    esquemaVacinal:{
      d0:{ prevista:"2025-05-20", real:"2025-05-20", status:"aplicada" },
      d3:{ prevista:"2025-05-23", real:"2025-05-23", status:"aplicada" },
      d7:{ prevista:"2025-05-27", real:"2025-05-27", status:"aplicada" },
      d14:{ prevista:"2025-06-03", real:"2025-06-03", status:"aplicada" }
    },
    indicacaoSoro: true
  },
  {
    id:6, mcv:"2024006",
    paciente:"Beatriz Nunes",
    cpf:"111.111.111-06", nascimento:"2005-04-12",
    telefone:"(16) 99999-0006",
    unidade:"UPA Anita",
    dataNotificacao:"2025-06-15",
    tipoAcidente:"arranhão", especieAnimal:"gato",
    localLesao:"membros superiores",
    tipoExposicao:"superficial",
    animalLocalizado:true, animalDomiciliado:true,
    status:"finalizado",
    esquemaVacinal:{
      d0:{ prevista:"2025-06-15", real:"2025-06-15", status:"aplicada" },
      d3:{ prevista:"2025-06-18", real:"2025-06-18", status:"aplicada" },
      d7:{ prevista:"2025-06-22", real:"2025-06-22", status:"aplicada" },
      d14:{ prevista:"2025-06-29", real:"2025-06-29", status:"aplicada" }
    },
    indicacaoSoro: false
  }
];

export const sorosMock = [
  { id:1, mcv:"2024004", paciente:"Camila Rodrigues",
    unidade:"UPA Anita", dataSolicitacao:"2025-06-20",
    medico:"Dr. Rafael Souza", crm:"CRM-SP 12345",
    peso:62, doseCalculada:"620 UI",
    viaAdministracao:"infiltração local",
    localLesao:"membros superiores",
    status:"solicitado", dataChegada:null, dataAplicacao:null },
  { id:2, mcv:"2024005", paciente:"Lucas Mendes",
    unidade:"Hospital Infantil", dataSolicitacao:"2025-05-20",
    medico:"Dra. Carla Lima", crm:"CRM-SP 67890",
    peso:80, doseCalculada:"800 UI",
    viaAdministracao:"intravenosa",
    localLesao:"tronco",
    status:"entregue", dataChegada:"2025-05-21", dataAplicacao:null },
  { id:3, mcv:"2024006", paciente:"Beatriz Nunes",
    unidade:"UPA Anita", dataSolicitacao:"2025-06-15",
    medico:"Dr. Paulo Mendes", crm:"CRM-SP 11111",
    peso:55, doseCalculada:"550 UI",
    viaAdministracao:"infiltração local",
    localLesao:"membros superiores",
    status:"finalizado", dataChegada:"2025-06-15", dataAplicacao:"2025-06-15" }
];

export const notificacoesWhatsappMock = [
  { id:1, paciente:"Pedro Henrique Alves", telefone:"(16) 99999-0001", tipo:"vacina", dose:"D+7", dataEnvio:"2025-06-16 08:00", status:"enviado", confirmado:true },
  { id:2, paciente:"Bruno Santos", telefone:"(16) 99999-0003", tipo:"vacina", dose:"D+3", dataEnvio:"2025-06-03 08:00", status:"falha", motivoFalha:"Número inválido" },
  { id:3, paciente:"Camila Rodrigues", telefone:"(16) 99999-0004", tipo:"soro", dataEnvio:"2025-06-21 08:00", status:"enviado", confirmado:true },
  { id:4, paciente:"Lucas Mendes", telefone:"(16) 99999-0005", tipo:"soro", dataEnvio:"2025-05-21 08:00", status:"enviado", confirmado:false },
  { id:5, paciente:"Beatriz Nunes", telefone:"(16) 99999-0006", tipo:"vacina", dose:"D+3", dataEnvio:"2025-06-18 08:00", status:"falha", motivoFalha:"Fora de serviço" },
  { id:6, paciente:"Pedro Henrique Alves", telefone:"(16) 99999-0001", tipo:"vacina", dose:"D+7", dataEnvio:null, status:"pendente", confirmado:false },
  { id:7, paciente:"Camila Rodrigues", telefone:"(16) 99999-0004", tipo:"soro", dataEnvio:null, status:"pendente", confirmado:false },
  { id:8, paciente:"Bruno Santos", telefone:"(16) 99999-0003", tipo:"vacina", dose:"D+14", dataEnvio:null, status:"pendente", confirmado:false }
];
