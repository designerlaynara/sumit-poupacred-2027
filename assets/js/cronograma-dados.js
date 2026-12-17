/* ==========================================================
   CRONOGRAMA — edite aqui quando a programação mudar.

   Cada linha: { hora, pauta, responsavel, tipo }
   tipo:
     "destaque"  → apresentação (fundo vermelho, responsável em destaque)
     "padrao"    → pauta comum
     "intervalo" → coffee break / almoço
     "definir"   → pauta a definir (não precisa de pauta nem responsável)

   Período com  noite: true  ocupa a largura toda no site.
   ========================================================== */
window.CRONOGRAMA = {
  atualizadoEm: "17 de dezembro de 2026",
  dias: [
    {
      id: "dia-1",
      numero: "01",
      agenda: { inicio: "20270114T080000", fim: "20270114T190000" }, // botão "Adicionar à agenda" (horário de Brasília)
      nome: "Dia 1",
      data: "Quinta-feira, 14 de janeiro",
      aba: "Qui · 14 de janeiro",
      periodos: [
        {
          nome: "Manhã",
          titulo: "Resultados 2026",
          faixa: "08h00 – 13h30",
          linhas: [
            { hora: "08h00–08h30", pauta: "Abertura do encontro", responsavel: "Leonardo Guarinão", tipo: "padrao" },
            { hora: "08h30–09h30", pauta: "Resultados comerciais consolidados", responsavel: "William", tipo: "padrao" },
            { hora: "09h30–10h00", pauta: "Resultados consolidados de 2026", responsavel: "Sheyla e regionais", tipo: "destaque" },
            { hora: "10h00–10h30", pauta: "Resultados consolidados de 2026", responsavel: "Franciele e regionais", tipo: "destaque" },
            { hora: "10h30–10h45", pauta: "Coffee break", tipo: "intervalo" },
            { hora: "10h45–11h15", pauta: "Resultados consolidados de 2026", responsavel: "Carla e regionais", tipo: "destaque" },
            { hora: "11h15–12h00", pauta: "Discussão dos resultados e aprendizados", responsavel: "Todos", tipo: "padrao" },
            { hora: "12h00–13h30", pauta: "Almoço", tipo: "intervalo" }
          ]
        },
        {
          nome: "Tarde",
          titulo: "Dinâmicas e diretorias",
          faixa: "13h30 – 19h00",
          linhas: [
            { hora: "13h30–14h30", pauta: "Dinâmica Evoluir para Crescer", responsavel: "William", tipo: "padrao" },
            { hora: "14h30–15h30", pauta: "Apresentação dos grupos e mesa-redonda", responsavel: "Todos", tipo: "padrao" },
            { hora: "15h30–15h45", pauta: "Coffee break", tipo: "intervalo" },
            { hora: "15h45–16h05", pauta: "Diretoria Administrativa", responsavel: "Edson H. Turuta", tipo: "destaque" },
            { hora: "16h05–16h25", pauta: "TI e DPO", responsavel: "Jackson Serrano", tipo: "destaque" },
            { hora: "16h25–16h45", pauta: "Marketing", responsavel: "Laynara Rosa", tipo: "destaque" },
            { hora: "16h45–17h05", pauta: "Financeiro", responsavel: "Manoel Messias", tipo: "destaque" },
            { hora: "17h05–17h25", pauta: "Produção", responsavel: "Dayane Ferreira", tipo: "destaque" },
            { hora: "17h25–17h45", pauta: "Eventos e Indicadores", responsavel: "Dayane Fiorini", tipo: "destaque" },
            { hora: "17h45–18h45", tipo: "definir" },
            { hora: "18h45–19h00", pauta: "Encerramento do primeiro dia", responsavel: "Leonardo e William", tipo: "padrao" }
          ]
        },
        {
          nome: "Noite",
          titulo: "Programação a definir",
          faixa: "A partir das 19h00",
          noite: true,
          linhas: [
            { hora: "A partir das 19h00", pauta: "Programação da noite a definir", tipo: "definir" }
          ]
        }
      ]
    },
    {
      id: "dia-2",
      numero: "02",
      agenda: { inicio: "20270115T080000", fim: "20270115T190000" },
      nome: "Dia 2",
      data: "Sexta-feira, 15 de janeiro",
      aba: "Sex · 15 de janeiro",
      periodos: [
        {
          nome: "Manhã",
          titulo: "Matriz, Seu Crédito e bancos",
          faixa: "08h00 – 13h30",
          linhas: [
            { hora: "08h00–08h30", tipo: "definir" },
            { hora: "08h30–08h50", pauta: "Treinamento e Relacionamento", responsavel: "Laísa Martinelli", tipo: "destaque" },
            { hora: "08h50–09h10", pauta: "RH", responsavel: "Letícia Rodrigues", tipo: "destaque" },
            { hora: "09h10–09h30", pauta: "Auditoria", responsavel: "Isabella Albertini", tipo: "destaque" },
            { hora: "09h30–09h50", pauta: "CRM", responsavel: "Luana Luiz", tipo: "destaque" },
            { hora: "09h50–10h10", pauta: "Operacional", responsavel: "Léo Rodrigues", tipo: "destaque" },
            { hora: "10h10–10h30", pauta: "Seu Crédito", responsavel: "Mauricio Chicale", tipo: "destaque" },
            { hora: "10h30–10h45", pauta: "Coffee break", tipo: "intervalo" },
            { hora: "10h45–11h15", tipo: "definir" },
            { hora: "11h15–11h30", pauta: "Apresentação do parceiro", responsavel: "Banco AmigoZ", tipo: "destaque" },
            { hora: "11h30–11h45", pauta: "Apresentação do parceiro", responsavel: "Santander", tipo: "destaque" },
            { hora: "11h45–12h00", tipo: "definir" },
            { hora: "12h00–13h30", pauta: "Almoço", tipo: "intervalo" }
          ]
        },
        {
          nome: "Tarde",
          titulo: "Compromisso 2027",
          faixa: "13h30 – 19h00",
          linhas: [
            { hora: "13h30–14h00", pauta: "Compromisso 2027", responsavel: "Sheyla e regionais", tipo: "destaque" },
            { hora: "14h00–14h30", pauta: "Compromisso 2027", responsavel: "Franciele e regionais", tipo: "destaque" },
            { hora: "14h30–15h00", pauta: "Compromisso 2027", responsavel: "Carla e regionais", tipo: "destaque" },
            { hora: "15h00–15h30", tipo: "definir" },
            { hora: "15h30–16h30", pauta: "Dinâmica Mapa de Compromissos — Primeiros 90 Dias", responsavel: "Todos", tipo: "destaque" },
            { hora: "16h30–19h00", tipo: "definir" }
          ]
        },
        {
          nome: "Noite",
          titulo: "Programação a definir",
          faixa: "A partir das 19h00",
          noite: true,
          linhas: [
            { hora: "A partir das 19h00", pauta: "Programação da noite a definir", tipo: "definir" }
          ]
        }
      ]
    }
  ]
};
