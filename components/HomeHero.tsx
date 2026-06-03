const capabilities = [
  {
    title: "Экструзия и профили",
    text: "Алюминиевые системы под фасады, витражи, интерьерные решения и индивидуальные проектные узлы.",
    image: "/tech/industrial-profiles.png"
  },
  {
    title: "Инженерная разработка",
    text: "Расчет нагрузок, подбор сечений, деталировка узлов и адаптация систем под архитектуру объекта.",
    image: "/tech/architectural-systems.png"
  },
  {
    title: "Финишная обработка",
    text: "Контроль геометрии, подготовка поверхности и аккуратная поставка элементов на монтаж.",
    image: "/about/about-desktop-03.png"
  }
];

const stats = [
  { value: "15+", label: "лет опыта" },
  { value: "30+", label: "реализованных объектов" },
  { value: "5+", label: "стран поставки" },
  { value: "24/7", label: "контроль производства" }
];

const process = [
  "Техническое задание и анализ архитектурной концепции",
  "Инженерная проработка профиля, стекла и крепежных узлов",
  "Производство, контроль качества и подготовка к логистике",
  "Сопровождение монтажа и финальная проверка результата"
];

const gallery = [
  "/about/about-desktop-01.png",
  "/about/about-desktop-02.png",
  "/facade-light/frame-03.jpg",
  "/facade-light/frame-05.jpg"
];

export function HomeHero() {
  return (
    <div className="bg-[#F4F0E8] text-[#1E1E1C]" dir="ltr">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/16 bg-[#171512]/62 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 text-white sm:px-8 lg:px-12">
          <a href="#top" className="text-xl font-semibold tracking-[0.42em]" aria-label="ALUFAR">
            ALUFAR
          </a>
          <nav className="hidden items-center gap-9 text-sm uppercase tracking-[0.18em] text-white/76 md:flex">
            <a className="transition hover:text-white" href="#factory">
              Завод
            </a>
            <a className="transition hover:text-white" href="#systems">
              Системы
            </a>
            <a className="transition hover:text-white" href="#quality">
              Качество
            </a>
            <a className="transition hover:text-white" href="#contacts">
              Контакты
            </a>
          </nav>
          <a
            href="#contacts"
            className="hidden border border-white/42 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-[#171512] sm:inline-flex"
          >
            Обсудить проект
          </a>
          <button className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden" aria-label="Open menu">
            <span className="h-px w-7 bg-white" />
            <span className="h-px w-7 bg-white" />
          </button>
        </div>
      </header>

      <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-[#171512]">
        <img
          src="/brand/desktop-facade-hero-final.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-28 text-white sm:px-8 sm:pb-16 lg:px-12">
          <div className="max-w-5xl">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.42em] text-[#C9A46A]">
              Aluminum factory and facade systems
            </p>
            <h1 className="max-w-5xl text-[clamp(3.4rem,8.2vw,8.8rem)] font-light leading-[0.92] tracking-normal">
              Завод ALUFAR
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-[1.7] text-white/78 sm:text-2xl">
              Производство алюминиевых архитектурных систем для фасадов, витражей и сложных объектов, где важны точность,
              долговечность и чистая инженерная эстетика.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#factory"
                className="inline-flex min-h-12 items-center border border-[#C9A46A] bg-[#C9A46A] px-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#171512] transition hover:bg-transparent hover:text-[#C9A46A]"
              >
                Смотреть производство
              </a>
              <a
                href="#systems"
                className="inline-flex min-h-12 items-center border border-white/38 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-[#171512]"
              >
                Системы ALUFAR
              </a>
            </div>
          </div>
          <div className="mt-16 grid border-y border-white/18 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-white/18 py-6 sm:border-l sm:px-7 sm:first:border-l-0">
                <strong className="block text-4xl font-light text-white sm:text-5xl">{stat.value}</strong>
                <span className="mt-2 block text-sm uppercase tracking-[0.14em] text-white/62">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="factory" className="bg-[#F4F0E8] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#B28A4C]">О заводе</p>
            <h2 className="mt-5 max-w-xl text-5xl font-light leading-[1.05] sm:text-7xl">
              Полный цикл для современной архитектуры
            </h2>
          </div>
          <div className="grid gap-8">
            <p className="max-w-3xl text-xl leading-[1.85] text-[#5F5A52] sm:text-2xl">
              ALUFAR объединяет проектирование, производство и подготовку алюминиевых систем для объектов с высокими
              требованиями к внешнему виду и эксплуатационным характеристикам.
            </p>
            <p className="max-w-3xl text-lg leading-[1.85] text-[#6F675D]">
              Команда работает с фасадными конструкциями, профильными системами, стеклом и узлами крепления так, чтобы
              каждый элемент пришел на стройку понятным, точным и готовым к аккуратному монтажу.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-14 grid max-w-[1440px] gap-5 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-12">
          <div className="relative min-h-[420px] overflow-hidden bg-[#D8CEC0]">
            <img src="/about/alufar-about-us.png" alt="" className="h-full w-full object-cover object-center" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <img src="/about/about-main.jpg" alt="" className="h-full min-h-[200px] w-full object-cover" />
            <div className="flex min-h-[200px] flex-col justify-end bg-[#1E1E1C] p-8 text-white">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C9A46A]">Precision</span>
              <p className="mt-5 text-3xl font-light leading-tight">Точность начинается до первого реза металла.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="systems" className="bg-[#E8DFD3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#B28A4C]">Возможности</p>
              <h2 className="mt-5 max-w-3xl text-5xl font-light leading-[1.05] sm:text-7xl">
                Производство, которое работает на архитектуру
              </h2>
            </div>
            <p className="max-w-md text-lg leading-[1.8] text-[#5F5A52]">
              От стандартных профилей до индивидуальных фасадных решений для высотных, общественных и премиальных
              проектов.
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {capabilities.map((item) => (
              <article key={item.title} className="bg-[#F4F0E8]">
                <img src={item.image} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="p-7">
                  <h3 className="text-3xl font-light">{item.title}</h3>
                  <p className="mt-5 text-lg leading-[1.75] text-[#635C53]">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="quality" className="bg-[#171512] py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#C9A46A]">Контроль качества</p>
            <h2 className="mt-5 text-5xl font-light leading-[1.05] sm:text-7xl">
              Система, где каждый этап проверяем
            </h2>
          </div>
          <div className="grid gap-0 border-t border-white/18">
            {process.map((item, index) => (
              <div key={item} className="grid gap-5 border-b border-white/18 py-8 sm:grid-cols-[90px_1fr]">
                <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[#C9A46A]">
                  0{index + 1}
                </span>
                <p className="text-2xl font-light leading-[1.35] text-white/86">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F0E8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((image, index) => (
              <img
                key={image}
                src={image}
                alt=""
                className={`w-full object-cover ${index % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/5] sm:mt-12"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contacts" className="bg-[#D8CEC0] py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-[#8D6E3F]">Новый проект</p>
            <h2 className="mt-5 max-w-3xl text-5xl font-light leading-[1.05] sm:text-7xl">
              Передайте задачу заводу, который понимает фасады
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-xl leading-[1.8] text-[#4F4942]">
              ALUFAR подключается на ранней стадии, помогает уточнить конструктив и готовит производство под реальные
              сроки объекта.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="mailto:info@alufar.com"
                className="inline-flex min-h-12 items-center bg-[#1E1E1C] px-6 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#B28A4C]"
              >
                info@alufar.com
              </a>
              <a
                href="tel:+972000000000"
                className="inline-flex min-h-12 items-center border border-[#1E1E1C]/28 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#1E1E1C] transition hover:border-[#1E1E1C]"
              >
                +972 00 000 0000
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#171512] py-10 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 text-sm text-white/56 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p className="text-lg font-semibold tracking-[0.38em] text-white">ALUFAR</p>
          <p>Aluminum systems factory for architectural projects</p>
        </div>
      </footer>
    </div>
  );
}
