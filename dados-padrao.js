// ========================================
// DADOS PADRÃO DO CALENDÁRIO CATEQUÉTICO
// ========================================

// Configuração padrão em formato JSON estruturado
const defaultData = {
  title: "Calendário Catequético 2026",
  parish: "Paróquia SENHOR BOM JESUS DOS AFLITOS",
  eventsStructured: {
    1: [],
    2: [
      {
        date: "2026-02-01",
        title: "1º Encontro Catequistas",
        subEvents: [
          { time: "8:30h", activity: "Reunião" },
          { time: "10h", activity: "Missa/Bênção" },
        ],
      },
      {
        date: "2026-02-07",
        title: "Sacramento da Crisma",
        subEvents: [],
      },
      {
        date: "2026-02-27",
        title: "Encontro Geral",
        subEvents: [
          { time: "18h", activity: "Encontro Abertura" },
          { time: "", activity: "(Pais/Catequizandos/Cônego)" },
        ],
      },
    ],
    3: [
      {
        date: "2026-03-03",
        title: "Retorno Oficial",
        subEvents: [{ time: "", activity: "(Por etapas)" }],
      },
      {
        date: "2026-03-04",
        title: "Continuação Retorno Oficial",
        subEvents: [{ time: "", activity: "Quaresma" }],
      },
      {
        date: "2026-03-28",
        title: "Via-Sacra e Retiro",
        subEvents: [{ time: "", activity: "Mutirão solidário" }],
      },
    ],
    4: [
      {
        date: "2026-04-05",
        title: "Domingo de Ramos",
        subEvents: [{ time: "", activity: "(Missa)" }],
      },
      {
        date: "2026-04-09",
        title: "Celebração da Ceia do Senhor",
        subEvents: [],
      },
      {
        date: "2026-04-11",
        title: "Confissão geral catequizandos",
        subEvents: [],
      },
      {
        date: "2026-04-12",
        title: "SACRAMENTO DA EUCARISTIA",
        subEvents: [],
      },
      {
        date: "2026-04-14",
        title: "Retorno pós-Páscoa",
        subEvents: [{ time: "", activity: "(Alegria Pascal)" }],
      },
      {
        date: "2026-04-15",
        title: "Retorno pós-Páscoa",
        subEvents: [{ time: "", activity: "(Renovação)" }],
      },
      {
        date: "2026-04-25",
        title: "Missa da Catequese",
        subEvents: [],
      },
    ],
    5: [
      {
        date: "2026-05-03",
        title: "Início Coroação",
        subEvents: [{ time: "", activity: "Entrega Terços (Missa)" }],
      },
      {
        date: "2026-05-24",
        title: "Missa da Catequese",
        subEvents: [],
      },
    ],
    6: [
      {
        date: "2026-06-07",
        title: "Encontro Sagrado Coração",
        subEvents: [],
      },
      {
        date: "2026-06-13",
        title: "Arraiá da Catequese",
        subEvents: [{ time: "", activity: "(Estudo Mandamentos)" }],
      },
      {
        date: "2026-06-27",
        title: "Estudo do Catecismo",
        subEvents: [{ time: "", activity: "(Catequistas)" }],
      },
      {
        date: "2026-06-28",
        title: "Missa da Catequese",
        subEvents: [],
      },
    ],
    7: [
      {
        date: "2026-07-11",
        title: "Início Recesso Geral",
        subEvents: [],
      },
    ],
    8: [
      {
        date: "2026-08-04",
        title: "Retomada da Catequese",
        subEvents: [],
      },
      {
        date: "2026-08-05",
        title: "Retomada da Catequese",
        subEvents: [],
      },
      {
        date: "2026-08-22",
        title: "Gincana Vocacional",
        subEvents: [],
      },
      {
        date: "2026-08-23",
        title: "Missa da Catequese",
        subEvents: [],
      },
    ],
    9: [
      {
        date: "2026-09-27",
        title: "Missa Catequética",
        subEvents: [{ time: "", activity: "(Entrega Bíblias)" }],
      },
    ],
    10: [
      {
        date: "2026-10-12",
        title: "N. Sra. Aparecida",
        subEvents: [{ time: "", activity: "(Missa)" }],
      },
      {
        date: "2026-10-25",
        title: "Missa da Catequese",
        subEvents: [],
      },
    ],
    11: [
      {
        date: "2026-11-01",
        title: "Teatro de Todos os Santos",
        subEvents: [],
      },
      {
        date: "2026-11-09",
        title: "Avaliação Geral dos Grupos",
        subEvents: [],
      },
      {
        date: "2026-11-14",
        title: "Encontro de Encerramento",
        subEvents: [],
      },
      {
        date: "2026-11-21",
        title: "Retiro (Crisma)",
        subEvents: [],
      },
      {
        date: "2026-11-22",
        title: "Missa de Ação de Graças",
        subEvents: [],
      },
      {
        date: "2026-11-28",
        title: "SACRAMENTO (CRISMA)",
        subEvents: [],
      },
      {
        date: "2026-11-30",
        title: "Início ensaios de Natal",
        subEvents: [],
      },
    ],
    12: [
      {
        date: "2026-12-13",
        title: "Cantata e Confraternização",
        subEvents: [{ time: "", activity: "(Missa)" }],
      },
    ],
  },
};

// Nomes dos meses
const monthNames = {
  1: "Janeiro",
  2: "Fevereiro",
  3: "Março",
  4: "Abril",
  5: "Maio",
  6: "Junho",
  7: "Julho",
  8: "Agosto",
  9: "Setembro",
  10: "Outubro",
  11: "Novembro",
  12: "Dezembro",
};

// Temas mensais
const monthlyThemes = {
  2: "Início da Caminhada Catequética.",
  3: "Quaresma e Campanha da Fraternidade.",
  4: "Semana Santa e Páscoa.",
  5: "Mês de Maria.",
  6: "Mês do Sagrado Coração.",
  7: "Recesso.",
  8: "Mês das Vocações.",
  9: "Mês da Bíblia (Campanha entrega Bíblia) e Setembro Amarelo.",
  10: "Mês Missionário e N. Sra. Aparecida (Semana Missionária: Terço e Gesto Missionário).",
  11: "Final do Ano Litúrgico.",
  12: "Advento e Encerramento.",
};

// Função helper: converte formato estruturado para formato texto (retrocompatibilidade com calendário)
function getDefaultParishEvents() {
  const result = {};

  for (let month = 2; month <= 12; month++) {
    const monthEvents = defaultData.eventsStructured[month];
    if (monthEvents && monthEvents.length > 0) {
      monthEvents.forEach((event) => {
        const parts = [event.title];

        event.subEvents.forEach((sub) => {
          if (sub.time && sub.activity) {
            parts.push(`${sub.time} - ${sub.activity}`);
          } else if (sub.activity) {
            parts.push(sub.activity);
          }
        });

        result[event.date] = parts.join("|");
      });
    }
  }

  return result;
}
