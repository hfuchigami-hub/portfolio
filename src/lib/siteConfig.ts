export const site = {
  title: "渕上英展 | AIソリューション・業務自動化",
  description:
    "零細・中小企業向けに、AIエージェント構築・業務自動化・チャットボット・AIコンサルティングを提供。現場に効くAIで業務を効率化します。",
  email: "h.fuchigami.aiwork@gmail.com",
  /** SNSのURLは差し替えてください（現状はプレースホルダー） */
  social: {
    x: "#",
    linkedin: "#",
  },
} as const;

export const stats = [
  { label: "AI導入支援社数", value: "30+", suffix: "社" },
  { label: "平均工数削減（イメージ）", value: "約35", suffix: "%" },
  { label: "初回ヒアリングから試行まで", value: "2〜4", suffix: "週" },
  { label: "継続サポート", value: "柔軟", suffix: "に対応" },
] as const;

export const services = [
  {
    title: "AIエージェント構築",
    description:
      "社内ナレッジを参照し、定型業務を代行するエージェントを設計・実装。ツール連携も含めてご提案します。",
  },
  {
    title: "業務自動化",
    description:
      "スプレッドシート、メール、基幹データの連携など、繰り返し作業をMakeやGASで自動化します。",
  },
  {
    title: "チャットボット構築",
    description:
      "問い合わせ対応や社内FAQ向けに、DifyやAPIを活用したチャットボットを構築・運用支援します。",
  },
  {
    title: "AIコンサルティング",
    description:
      "どこから始めるか、投資対効果、リスクの整理まで。現場の負担を踏まえたロードマップを一緒に作ります。",
  },
] as const;

export const caseStudies = [
  {
    industry: "卸売業（B向け）",
    challenge: "見積・在庫確認の問い合わせが電話とメールに集中し、担当者が常時対応。",
    outcome:
      "社内マニュアルと在庫CSVを参照するチャットボットを導入し、一次対応の約6割を自動化（イメージ事例）。",
  },
  {
    industry: "地域サービス業",
    challenge: "予約変更の連絡がバラバラに届き、台帳への転記ミスが発生。",
    outcome:
      "フォーム入力からスプレッドシート反映、通知までを自動化し、転記ミスと確認工数を削減（イメージ事例）。",
  },
  {
    industry: "小規模EC運営",
    challenge: "商品説明や返信文の作成に時間がかかり、マーケに割く時間が不足。",
    outcome:
      "ブランドトーンに合わせた文案ドラフト生成フローを構築し、作成時間を短縮（イメージ事例）。",
  },
] as const;

export const galleryItems = [
  {
    title: "社内ナレッジボット",
    subtitle: "Dify / ドキュメント連携",
    image: "/gallery/demo-1.svg",
  },
  {
    title: "受注データ自動取り込み",
    subtitle: "Make / スプレッドシート",
    image: "/gallery/demo-2.svg",
  },
  {
    title: "問い合わせ一次応答",
    subtitle: "OpenAI API / メール連携",
    image: "/gallery/demo-3.svg",
  },
  {
    title: "日報サマリー生成",
    subtitle: "LangChain / Slack通知",
    image: "/gallery/demo-4.svg",
  },
] as const;

export const testimonials = [
  {
    name: "佐藤 健太",
    role: "製造業 経営者（架空）",
    quote:
      "専門用語が多い業界でも、現場の言葉で整理してくれたので、何から手を付けるかが明確になりました。",
    initial: "佐",
  },
  {
    name: "田中 美咲",
    role: "事務代行 個人事業主（架空）",
    quote:
      "小さく試して広げる進め方が合っていて、いきなり大きなシステムに踏み切らずに済みました。",
    initial: "田",
  },
  {
    name: "鈴木 一郎",
    role: "小売店 オーナー（架空）",
    quote:
      "自動化の仕組みが分かりやすく、自分たちでも微調整できる形で納品してもらえたのが助かっています。",
    initial: "鈴",
  },
] as const;

export const processSteps = [
  {
    step: 1,
    title: "無料ヒアリング",
    text: "課題・データの置き場所・セキュリティの前提を30〜60分で整理します。",
  },
  {
    step: 2,
    title: "提案・お見積り",
    text: "小さく始める案と、拡張時のイメージをセットでご提示します。",
  },
  {
    step: 3,
    title: "試作・検証",
    text: "実データを用いたPoCや限定リリースで効果と運用負荷を確認します。",
  },
  {
    step: 4,
    title: "本番導入・運用支援",
    text: "本番移行、監視、改善サイクル。必要に応じて社内への説明資料も支援します。",
  },
] as const;

export const faqItems = [
  {
    q: "AIを導入するには、どのくらいの予算が必要ですか？",
    a: "規模によりますが、まずは月額のAPI費用と軽い自動化から始めるプランも可能です。ヒアリング後に段階的なプランをご提案します。",
  },
  {
    q: "社内データを外部に出しても大丈夫か不安です。",
    a: "取り扱うデータの種類に応じて、オンプレに近い構成や匿名化、権限設計を検討します。前提条件を先にすり合わせます。",
  },
  {
    q: "うちはITに詳しい人がいませんが大丈夫？",
    a: "運用しやすい画面・手順に落とし込み、引き継ぎ資料と簡単な操作レクから対応します。",
  },
  {
    q: "既存のExcelやスプレッドシートと連携できますか？",
    a: "はい。GoogleスプレッドシートやMicrosoft 365との連携、CSVの定期取り込みなど、現場の運用に合わせて設計します。",
  },
] as const;

export const profile = {
  name: "渕上 英展",
  role: "AIソリューション・業務自動化",
  bio: `元IT企業のプリセールスとして10年間、ECサイトや基幹システム、学習アプリの設計・開発に携わりました。2026年からAIソリューション事業を開始し、これまでに30社以上のAI導入を支援しています。`,
  motto:
    "「AIは特別な技術ではなく、ビジネスの課題を解決するためのツール」——中小企業でも手が届くAI活用を提案しています。",
  skills: [
    "Python",
    "LangChain",
    "OpenAI API",
    "Dify",
    "Make",
    "Google Apps Script",
    "Next.js",
    "Vercel",
  ],
  belief:
    "テクノロジーの力を使いこなすことが目的ではありません。あなたのビジネスの課題を解決することが、私の仕事です。",
} as const;
