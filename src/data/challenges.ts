export type Challenge = {
  id: number
  phase: string
  points: number
  context: string
  question: string
  options: string[]
  correctOption: number
  successFeedback: string
  errorFeedback: string
  concept: string
  evidence?: {
    label: string
    lines: string[]
  }
  terminal?: boolean
}

export const challenges: Challenge[] = [
  {
    id: 1,
    phase: 'VARREDURA E RECONHECIMENTO',
    points: 15,
    context:
      'Você recebeu o resultado da varredura do servidor da empresa. Foram identificadas quatro portas abertas: 21, 22, 80 e 3306.',
    question: 'O que podemos concluir ao encontrar essas quatro portas abertas?',
    options: [
      'O servidor está comprometido e foi invadido.',
      'Existem serviços disponíveis que precisam ser identificados e analisados.',
      'Todas as portas abertas representam vulnerabilidades.',
    ],
    correctOption: 1,
    successFeedback:
      'Correto! Uma porta aberta indica que existe um serviço aceitando conexões. Isso não comprova uma vulnerabilidade ou invasão. É necessário investigar o serviço, sua finalidade e sua configuração.',
    errorFeedback:
      'Não necessariamente. Uma porta aberta não significa que o servidor foi invadido nem que possui uma vulnerabilidade. É preciso identificar e analisar o serviço.',
    concept: 'Varredura, portas abertas e reconhecimento de serviços.',
    terminal: true,
    evidence: {
      label: '[SIMULAÇÃO] RESULTADO FICTÍCIO DE VARREDURA',
      lines: [
        'analyst@cyberlab:~$ nmap -sV 192.0.2.15',
        '',
        'PORT      STATE   SERVICE',
        '21/tcp    open    ftp',
        '22/tcp    open    ssh',
        '80/tcp    open    http',
        '3306/tcp  open    mysql',
        '',
        'Scan completed.',
      ],
    },
  },
  {
    id: 2,
    phase: 'INVESTIGAÇÃO',
    points: 10,
    context:
      'A empresa possui uma aplicação web pública e você precisa realizar testes de segurança nela.',
    question:
      'Qual ferramenta seria mais adequada para auxiliar nos testes de segurança dessa aplicação?',
    options: ['Nmap.', 'OWASP ZAP.', 'OpenVAS.'],
    correctOption: 1,
    successFeedback:
      'Correto! O OWASP ZAP é uma ferramenta direcionada a testes de segurança em aplicações web, auxiliando na identificação de possíveis vulnerabilidades.',
    errorFeedback:
      'Essa ferramenta possui outra finalidade principal. O Nmap é utilizado principalmente para descoberta de redes e serviços, enquanto o OpenVAS auxilia na identificação automatizada de vulnerabilidades. O OWASP ZAP é voltado a aplicações web.',
    concept: 'Diferenças entre as ferramentas Nmap, OWASP ZAP e OpenVAS.',
    evidence: {
      label: 'ATIVO EM ANÁLISE',
      lines: [
        'SERVIÇO: HTTP · PORTA 80',
        'FUNÇÃO: Aplicação web pública',
        'STATUS: Configuração de segurança pendente de avaliação',
      ],
    },
  },
  {
    id: 3,
    phase: 'INVESTIGAÇÃO',
    points: 15,
    context:
      'Durante a análise, uma ferramenta automatizada identificou uma possível vulnerabilidade em um dos serviços do servidor.',
    question: 'Qual deve ser a próxima atitude do profissional de segurança?',
    options: [
      'Considerar imediatamente que o sistema foi invadido.',
      'Ignorar o resultado, pois ferramentas automatizadas sempre apresentam erros.',
      'Investigar e validar o resultado dentro do escopo autorizado.',
    ],
    correctOption: 2,
    successFeedback:
      'Correto! Ferramentas automatizadas podem apresentar falsos positivos ou resultados que precisam de confirmação. A análise técnica e a validação controlada ajudam a determinar se existe uma falha real e qual seria seu impacto.',
    errorFeedback:
      'Um alerta de ferramenta não confirma automaticamente uma invasão ou vulnerabilidade explorável. O resultado precisa ser investigado e validado.',
    concept: 'Análise de vulnerabilidades, falsos positivos e Pentest.',
    evidence: {
      label: 'ALERTA AUTOMATIZADO',
      lines: [
        'SEVERIDADE: A classificar',
        'CONFIANÇA: Requer validação manual',
        'ESCOPO: SERVIDOR-EMPRESA-01',
      ],
    },
  },
  {
    id: 4,
    phase: 'AVALIAÇÃO',
    points: 20,
    context:
      'Durante a investigação, você descobriu que o MySQL está acessível externamente, sem restrição de origem, mesmo armazenando informações de clientes.',
    question: 'Qual serviço merece prioridade de investigação nesse cenário?',
    options: [
      'SSH, mesmo com autenticação por chaves e acesso restrito.',
      'MySQL, devido à exposição externa e à ausência de restrição de origem.',
      'HTTP, simplesmente porque está aberto.',
    ],
    correctOption: 1,
    successFeedback:
      'Correto! O banco de dados merece atenção prioritária devido à exposição externa e ao potencial impacto sobre informações de clientes. A classificação definitiva do risco ainda depende de uma investigação mais completa.',
    errorFeedback:
      'A situação do MySQL apresenta uma condição de exposição que merece prioridade, especialmente por armazenar informações de clientes e não possuir restrição de origem.',
    concept:
      'Análise de resultados, exposição de serviços, impacto e priorização de riscos.',
    evidence: {
      label: 'COMPARATIVO DE EXPOSIÇÃO',
      lines: [
        'SSH · Chaves + endereços autorizados',
        'HTTP · Aplicação pública · avaliação pendente',
        'MYSQL · Externo + sem restrição de origem + dados de clientes',
      ],
    },
  },
  {
    id: 5,
    phase: 'RESPOSTA E PREVENÇÃO',
    points: 20,
    context:
      'Após a análise, a equipe decide reduzir a exposição externa do banco de dados.',
    question: 'Qual medida seria mais adequada?',
    options: [
      'Permitir conexões externas sem restrições.',
      'Restringir o acesso ao banco de dados à rede privada e aos endereços autorizados.',
      'Desativar todas as ferramentas de segurança.',
    ],
    correctOption: 1,
    successFeedback:
      'Correto! Restringir a exposição do banco de dados, utilizar regras de firewall e permitir somente conexões necessárias reduz as possibilidades de acesso não autorizado.',
    errorFeedback:
      'A medida adequada é reduzir a exposição do banco de dados, permitindo conexões apenas de origens autorizadas e necessárias.',
    concept: 'Prevenção, firewall, controle de acesso e redução da superfície de ataque.',
    evidence: {
      label: 'ALVO DE CORREÇÃO',
      lines: [
        'SERVIÇO: MySQL · 3306/tcp',
        'ESTADO ATUAL: Aceita conexões externas',
        'OBJETIVO: Reduzir superfície de ataque',
      ],
    },
  },
  {
    id: 6,
    phase: 'RESPOSTA E PREVENÇÃO',
    points: 20,
    context:
      'A equipe finalizou o planejamento de uma avaliação de segurança e precisa iniciar os testes.',
    question: 'Em qual situação um profissional pode realizar um teste de penetração?',
    options: [
      'Em qualquer sistema disponível na internet.',
      'Apenas quando recebe autorização e trabalha dentro de um escopo definido.',
      'Sempre que utiliza uma ferramenta conhecida.',
    ],
    correctOption: 1,
    successFeedback:
      'Correto! Testes de penetração precisam de autorização explícita, definição de escopo e respeito aos limites estabelecidos. A utilização de ferramentas não concede permissão para testar sistemas de terceiros.',
    errorFeedback:
      'O uso de ferramentas de segurança não concede autorização. Um teste de penetração deve possuir permissão explícita e limites bem definidos.',
    concept: 'Ética profissional, autorização e responsabilidade em segurança da informação.',
    evidence: {
      label: 'CONDIÇÕES PARA INÍCIO',
      lines: [
        'AUTORIZAÇÃO: Pendente de confirmação',
        'ESCOPO: Deve estar documentado',
        'LIMITES: Devem ser respeitados durante toda a avaliação',
      ],
    },
  },
]
