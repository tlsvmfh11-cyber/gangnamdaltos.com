import { useState, useEffect, useRef } from "react";
import { Phone, MessageCircle, Send, ChevronDown } from "lucide-react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const handleScroll = () => {
      const scrollY = window.scrollY + 60;
      let current = "";
      sections.forEach((section) => {
        const el = section as HTMLElement;
        if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          current = el.id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "sec1", label: "소개" },
    { id: "sec2", label: "시스템" },
    { id: "sec3", label: "가격" },
    { id: "sec4", label: "서비스" },
    { id: "sec5", label: "후기" },
    { id: "sec-faq", label: "FAQ" },
    { id: "sec6", label: "예약" },
  ];

  return (
    <header className="fixed z-50 top-0 w-full bg-black/80 backdrop-blur" role="banner" data-testid="header">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-2 justify-between items-center">
        <a href="#" className="font-display text-4xl py-2 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" aria-label="강남 달토 홈으로 이동" data-testid="link-home">
          강남 달토
        </a>
        <button
          className="sm:hidden text-white p-2 rounded-md"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          data-testid="button-menu-toggle"
        >
          <div className="w-6 h-6 flex flex-col justify-around">
            <span className={`block w-full h-0.5 bg-white transition duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-full h-0.5 bg-white transition duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-full h-0.5 bg-white transition duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
        <nav
          className={`${isMenuOpen ? "flex" : "hidden"} sm:flex flex-col sm:flex-row pb-4 sm:pb-0 w-full sm:w-auto`}
          role="navigation"
          aria-label="메인 내비게이션"
          data-testid="nav-menu"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`inline-block p-3 text-lg font-display transition-colors ${activeSection === item.id ? "text-gold-300" : "text-stone-200 hover:text-gold-400"}`}
              onClick={() => setIsMenuOpen(false)}
              data-testid={`link-nav-${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section aria-label="강남 달토 메인 비주얼" data-testid="section-hero">
      <div className="relative h-screen lg:h-auto lg:aspect-[16/8] overflow-hidden">
        <div className="absolute inset-0">
          <video
            className="w-full h-screen lg:h-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            poster="/img/cover.jpg"
            aria-hidden="true"
            data-testid="video-hero"
          >
            <source src="/img/cover.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative h-full bg-black/50">
          <div className="flex justify-center items-center text-center h-full min-h-screen lg:min-h-0">
            <div>
              <h1 className="font-display text-5xl md:text-6xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-hero-title">
                강남 달토 <br /> 달리는토끼 <br /> 런닝레빗 <br />주대 가격 안내
              </h1>
              <p className="text-stone-300 text-lg md:text-xl mt-4">강남역 삼정호텔 | 500평 프리미엄 가라오케 | 365일 예약 가능</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section id="sec1" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/95" aria-labelledby="intro-heading" data-testid="section-intro">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 lg:flex lg:items-center lg:flex-row-reverse gap-10">
          <div className="lg:w-[500px] mb-10 lg:mb-0 flex-shrink-0">
            <img className="object-cover rounded-2xl mx-auto w-full" src="/img/1-1.jpg" alt="강남 달토 달리는토끼 - 기대 이상의 만족을 드리는 강남 프리미엄 가라오케" loading="lazy" width="500" height="500" data-testid="img-intro-1" />
          </div>
          <div>
            <h2 id="intro-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-intro-title">
              안녕하세요, <br className="xl:hidden" /> 강남 달토(달리는토끼) 입니다
            </h2>
            <p className="text-base text-stone-200 mb-3">저희 <strong>달토</strong> 홈페이지를 찾아주셔서 진심으로 감사드립니다. <strong>강남 달토</strong>는 강남에서 오래 운영된 가라오케 중 하나로, 단골 손님들과 처음 방문하시는 분들 모두가 편하게 즐길 수 있는 술자리를 만드는 것을 가장 중요하게 생각합니다. 유흥업계 특유의 어색한 분위기나 부담스러운 흐름보다는, 조금 더 자연스럽고 차분하게, 친구 만나러 오듯 편한 마음으로 들러주실 수 있는 곳이 되기 위해 늘 고민하고 있습니다.</p>
            <p className="text-base text-stone-200 mb-3"><strong>달리는토끼(런닝레빗)</strong>는 고객 한 분 한 분이 좋은 기억을 남기고 가시길 바라는 마음으로 운영하고 있습니다. 특히 "처음이라 어색한데 잘 놀다 갈 수 있을까?" "비즈니스 자린데 괜찮을까?" 이런 고민을 하시는 분들이 많은데, 실제로 방문해보시면 생각보다 훨씬 편안하게 이용하실 수 있습니다. 다년간 한자리에서 운영해오면서 다양한 손님들을 맞이해왔고, 그 경험이 지금의 안정적인 시스템과 편안한 분위기를 만들었습니다.</p>
            <p className="text-base text-stone-200 mb-3">이 자리는 단순히 노래하고 술자리를 하는 공간을 넘어서, 하루의 스트레스와 피로를 털고 가벼운 마음으로 즐길 수 있는 자리이길 바랍니다. 오늘도 좋은 시간을 보내실 수 있도록 저희 <strong>강남 달토</strong>는 최선을 다해 준비하고 있습니다. 홈페이지를 통해 <strong>강남 달토 가격</strong>, 주대, 시스템, 후기, 예약 방법까지 자세히 안내해드릴 테니 편하게 둘러보시고 궁금한 점 있으시면 언제든 연락 주세요. 앞으로도 신뢰할 수 있는 강남 달토가 되겠습니다.</p>
            <p className="text-base text-stone-200"><strong>강남 달토(달리는토끼, 런닝래빗)</strong>는 역삼동 삼정호텔에 자리 잡고 있는 가라오케로, 다년간 한 자리에서 손님들을 맞이해온 전통 있는 공간입니다. 단순히 오래됐다는 의미보다는, 그만큼 꾸준히 찾는 손님들이 많았고, 계속해서 선택받아 왔다는 점에서 달토만의 가치를 증명한다고 생각합니다. 특히 같은 업종들이나 가격면 가성비면에서는 아무래도 저희 업소가 사이즈부분 출근인원수 서비스부분 다른 업소와 차별화를 둘수있을만큼 더 좋다고 자부합니다.</p>
          </div>
        </div>
        <div className="lg:flex lg:items-center gap-10">
          <div className="lg:w-[1000px] mb-10 lg:mb-0 flex-shrink-0">
            <img className="aspect-video object-cover rounded-2xl w-full" src="/img/1-2.jpg" alt="강남 달토 내부 - 500평 규모 넓고 쾌적한 프리미엄 가라오케 룸" loading="lazy" width="1000" height="562" data-testid="img-intro-2" />
          </div>
          <div>
            <p className="text-base text-stone-200 mb-3"><strong>달토</strong>는 넓고 쾌적한 룸 구성, 깔끔한 기본 세팅, 그리고 웨이터진행이 아닌 직접 상주하는 담당 부장을 큰 장점으로 가지고 있습니다. 500평 규모의 큰 공간이기 때문에 룸 간 간격도 넉넉하고, 어수선함 없이 안정적인 분위기에서 즐길 수 있습니다. 특히 처음 방문하는 분들이 느끼는 부담을 덜기 위해, 자연스러운 템포로 진행을 돕고, 불필요한 옵션이나 강요는 전혀 하지 않습니다. 이러한 운영 철학 덕분에 <strong>재방문율 90% 이상</strong>의 결과를 만들 수 있었습니다.</p>
            <p className="text-base text-stone-200">접근성도 매우 좋습니다. 강남역 8번 출구 기준 도보 약 8분 거리, 삼정호텔 내부라 주차와 발렛도 편리하게 이용할 수 있습니다. 회식 자리, 비즈니스 접대, 모임, 친구들과의 가벼운 술자리 등 어떤 자리든 어울리는 곳이며, 매니저들이 손님의 분위기와 용도에 따라 자연스럽게 맞춰드리기 때문에 만족도가 높습니다. 사이트에서는 <strong>강남 달토 가격</strong>, <strong>강남 달토 주대</strong>, 이용 시스템 등을 정직하고 자세하게 안내하고 있으니 참고하시면 더욱 편하게 방문하실 수 있습니다. 오랜 운영 경험을 바탕으로 손님들이 가성비있게 좋은 수질과 수량의 가게로 만들어가는 것, 그것이 <strong>달토</strong>의 목표입니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SystemSection() {
  const patterns = [
    {
      img: "/img/2-1.jpg",
      gradient: "to right",
      texts: [
        "현재 강남 대부분의 유흥 업종은 60분 시스템(T/C) 으로 운영되고 있으며 강남 달토 역시 이 기준에 맞춰 기본 60분 단위, 연장 60분 단위로 구성되어 있습니다.",
        "이 시스템은 복잡함을 줄이고 손님이 이용 시간을 쉽게 파악할 수 있도록 만들어진 구조로, 처음 방문하는 분들도 헷갈림 없이 이용하실 수 있게 돕습니다.",
      ],
      align: "right",
      alt: "강남 달토 시스템 - 기본 60분 T/C 운영 안내",
    },
    {
      img: "/img/2-2.jpg",
      gradient: "to left",
      texts: [
        "입장 시 담당부장이 동행하여 간단한 안내를 드리고, 룸에 착석하시면 기본 세팅이 바로 준비됩니다.",
        "기본 세팅에는 물, 음료, 맥주 등이 포함되며, 깔끔하게 갖춰져 있어 바로 편안한 분위기로 시작할 수 있습니다.",
        "이후 진행되는 룸 초이스(Choice) 는 손님이 직접 선택할 수 있으며, 원하시면 담당 부장이 손님의 취향·성향·대화 스타일 등을 간단히 파악한 뒤 자연스럽게 추천을 도와드립니다.",
      ],
      align: "left",
      alt: "강남 달토 입장 안내 - 담당 부장 동행 및 기본 세팅",
    },
    {
      img: "/img/2-3.jpg",
      gradient: "to right",
      texts: [
        "달토는 강요나 과한 진행을 하지 않는 것으로 유명합니다 원하시는 템포에 맞춰 조용히 진행하거나, 활기 있게 분위기를 맞춰드리는 등 상황에 따라 조절해 드립니다.",
        "또한 모든 비용 구조는 사전에 안내해드리며, 예상치 못한 추가 요금이 발생하지 않도록 투명한 시스템을 운영하고 있습니다.",
        "이러한 방식 덕분에 \"처음 와도 어색하지 않고 편하다\"는 후기가 많습니다.",
      ],
      align: "right",
      alt: "강남 달토 투명한 가격 시스템 - 추가 요금 없는 운영",
    },
    {
      img: "/img/2-4.jpg",
      gradient: "to left",
      texts: [
        "이 밖에도 모든 룸은 위생적으로 관리되고 있으며, 음향 장비는 최신 장비로 유지합니다.",
        "노래 부르는 손님이 많은 업종 특성상 음향 퀄리티는 매우 중요하기 때문에, 정기적인 점검과 세팅을 통해 언제 방문해도 안정적인 상태를 유지하고 있습니다.",
        "달토의 시스템은 단순하지만 명확합니다. 편안하고 부담 없는 이용, 그리고 다시 찾고 싶은 자연스러운 분위기로 재방문율 99퍼센트로 이끌겠습니다.",
      ],
      align: "left",
      alt: "강남 달토 최신 음향 시설 및 위생 관리",
    },
  ];

  return (
    <section id="sec2" className="scroll-mt-14 bg-stone-950/70" aria-labelledby="system-heading" data-testid="section-system">
      <div className="sr-only">
        <h2 id="system-heading">강남 달토 시스템 안내 - T/C 60분 단위 운영</h2>
      </div>
      <div>
        {patterns.map((pattern, idx) => (
          <article
            key={idx}
            className="bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(${pattern.gradient}, #000, #000d, #0000), url('${pattern.img}')`,
            }}
            aria-label={pattern.alt}
            data-testid={`pattern-${idx}`}
          >
            <div className={`flex flex-col justify-center items-center text-center text-white py-32 md:py-40 px-10 md:px-10 lg:px-[3.75rem] xl:px-20 ${
              pattern.align === "right" ? "sm:pr-48 md:pr-96 lg:pr-[600px] xl:pr-[800px]" : "sm:pl-48 md:pl-96 lg:pl-[600px] xl:pl-[800px]"
            }`}>
              {pattern.texts.map((text, tIdx) => (
                <p key={tIdx} className="text-lg max-w-md mb-3 last:mb-0">{text}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PriceSection() {
  return (
    <section id="sec3" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/95" aria-labelledby="price-heading" data-testid="section-price">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="price-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-price-title">
          강남 달토 가격 · 주대 안내
        </h2>
        <p className="text-base text-stone-200 mb-8"><strong>강남 달토 가격</strong>과 <strong>강남 달토 주대</strong>는 가장 많이 문의하시는 내용입니다. 달토는 가격 구조를 어렵게 만들지 않습니다. 모든 손님이 이해하기 쉽도록 T/C(기본 60분 단위) 를 기준으로 하고, 연장 시에도 동일하게 60분이 추가되는 방식으로 운영하고 있습니다. 이 구조가 가장 명확하고 깔끔해서 불필요한 오해나 부담을 줄여줍니다.</p>
        <div className="flex flex-col lg:flex-row xl:items-center gap-8 mb-20">
          <div className="lg:flex-1 h-full">
            <table className="table-fixed w-full h-full text-center" data-testid="table-price">
              <caption className="sr-only">강남 달토 주대 가격표 - 1부, 2부, T/C 시간당, 연장, 선수, WT 금액 안내</caption>
              <thead>
                <tr>
                  <th className="border-0 bg-transparent !border-none" scope="col"><span className="sr-only">항목</span></th>
                  <th className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-gold-300 font-display text-xl" scope="col">1부</th>
                  <th className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-gold-300 font-display text-xl" scope="col">2부</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">
                    주대 <br /> <span className="text-sm opacity-80">*기본 위스키 한 병당 금액</span>
                  </td>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">200,000원</td>
                  <td rowSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">150,000원</td>
                </tr>
                <tr>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">180,000원</td>
                </tr>
                <tr>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">T/C 시간당</td>
                  <td colSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">130,000원</td>
                </tr>
                <tr>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">T/C 연장</td>
                  <td colSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">150,000원</td>
                </tr>
                <tr>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">선수</td>
                  <td colSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">70,000원</td>
                </tr>
                <tr>
                  <td className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">WT</td>
                  <td colSpan={2} className="px-4 py-6 lg:py-8 xl:py-7 border border-gold-400/50 bg-black/60 text-stone-200">50,000원</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="lg:flex-1">
            <BottleIcon />
            <h3 className="inline-block ml-2 text-lg font-bold text-gold-300">합리적인 주대 구성</h3>
            <p className="mt-2 text-base text-stone-200 mb-3">달토는 깔끔한 기본 세팅과 합리적인 주대 구성으로 오랜 기간 사랑받아왔습니다. 기본적으로 룸 이용 시 물·음료·맥주 등의 기본 세팅이 제공되며, 주류 및 안주 구성은 손님이 편하신 스타일에 따라 선택할 수 있도록 되어 있습니다. 또한 비즈니스 자리, 회식, 지인 모임 등 목적에 따라 적절한 금액대를 안내드리기 때문에 "생각보다 부담이 적었다"는 후기가 많습니다.</p>
            <ForkKnifeIcon />
            <h3 className="inline-block ml-2 text-lg font-bold text-gold-300">투명한 비용 구조</h3>
            <p className="mt-2 text-base text-stone-200 mb-3">가격 관련하여 중요한 점은 투명함입니다. 강남 일부 업소에서는 자리 분위기나 상황에 따라 비용이 달라져 뒤늦게 부담이 생기는 경우가 있는데, <strong>강남 달토</strong>는 이런 부분을 철저하게 배제합니다. 입장 전에 필요한 내용을 모두 안내드리고, 이용 중간에 새로운 비용이 발생해야 하는 상황이 있더라도 반드시 사전에 동의를 받은 뒤 진행합니다. 불편하거나 부담될 수 있는 상황은 미리 차단함으로써 손님이 안심하고 즐길 수 있도록 하는 것이 달토의 기본 철학입니다.</p>
            <ClockIcon />
            <h3 className="inline-block ml-2 text-lg font-bold text-gold-300">사전 예약 할인 혜택</h3>
            <p className="mt-2 text-base text-stone-200 mb-3">또 한 가지 장점은 사전 예약 할인 및 시간대별 혜택입니다. 요일별로 이용량 차이가 있기 때문에, 사전에 예약해주시면 더 합리적인 구성으로 안내드릴 수 있습니다. 특히 단체 예약, 비즈니스 접대, 생일 모임 등은 일정에 맞춰 맞춤형 금액 구성이 가능하니, 예약 시 간단히 용도만 말씀해주시면 됩니다.</p>
            <QuestionIcon />
            <h3 className="inline-block ml-2 text-lg font-bold text-gold-300">가격 문의</h3>
            <p className="mt-2 text-base text-stone-200">정확한 <strong>강남 달토 가격</strong>이나 <strong>강남 달토 주대</strong>, 이용 시간·요금 구조가 궁금하시면 편하게 문의만 주세요. 복잡한 설명 없이 숫자로 정확히, 예산에 맞춰 안내드릴 테니 부담 갖지 않으셔도 됩니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BottleIcon() {
  return (
    <svg className="inline-block mt-2 w-8 text-gold-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
      <path fill="currentColor" d="M240 64C240 46.3 254.3 32 272 32L368 32C385.7 32 400 46.3 400 64C400 81.7 385.7 96 368 96L368 199.3C432.9 219.7 480 280.3 480 352L480 544C480 579.3 451.3 608 416 608L224 608C188.7 608 160 579.3 160 544L160 352C160 280.4 207.1 219.7 272 199.3L272 96C254.3 96 240 81.7 240 64zM320 480C355.3 480 384 447.6 384 416C384 394.8 355.1 351.5 336.1 325.4C328 314.3 311.9 314.3 303.8 325.4C284.8 351.5 255.9 394.8 255.9 416C255.9 447.6 284.6 480 319.9 480z" />
    </svg>
  );
}

function ForkKnifeIcon() {
  return (
    <svg className="inline-block mt-2 w-8 text-gold-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
      <path fill="currentColor" d="M126.4 117.9C120.8 101.1 102.7 92.1 85.9 97.6C69.1 103.1 60.1 121.4 65.7 138.1L120.9 304L96 304C82.7 304 72 314.7 72 328C72 341.3 82.7 352 96 352L136.9 352L193.6 522.1C198.1 535.6 211 544.5 225.2 544C239.4 543.5 251.6 533.6 255 519.8L297 352L343 352L385 519.8C388.4 533.6 400.6 543.5 414.8 544C429 544.5 441.9 535.6 446.4 522.1L503.1 352L544 352C557.3 352 568 341.3 568 328C568 314.7 557.3 304 544 304L519.1 304L574.4 138.1C580 121.3 570.9 103.2 554.2 97.6C537.5 92 519.3 101.1 513.7 117.8L451.7 303.9L397.1 303.9L351.2 120.1C347.5 106 334.7 96 320 96C305.3 96 292.5 106 289 120.2L243 304L188.4 304L126.4 117.9zM204.4 352L231 352L219.6 397.6L204.4 352zM309 304L320 259.9L331 304L309 304zM409 352L435.6 352L420.4 397.6L409 352z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="inline-block mt-2 w-8 text-gold-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
      <path fill="currentColor" d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z" />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <svg className="inline-block mt-2 w-8 text-gold-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
      <path fill="currentColor" d="M224 224C224 171 267 128 320 128C373 128 416 171 416 224C416 266.7 388.1 302.9 349.5 315.4C321.1 324.6 288 350.7 288 392L288 416C288 433.7 302.3 448 320 448C337.7 448 352 433.7 352 416L352 392C352 390.3 352.6 387.9 355.5 384.7C358.5 381.4 363.4 378.2 369.2 376.3C433.5 355.6 480 295.3 480 224C480 135.6 408.4 64 320 64C231.6 64 160 135.6 160 224C160 241.7 174.3 256 192 256C209.7 256 224 241.7 224 224zM320 576C342.1 576 360 558.1 360 536C360 513.9 342.1 496 320 496C297.9 496 280 513.9 280 536C280 558.1 297.9 576 320 576z" />
    </svg>
  );
}

function ServiceSection() {
  const services = [
    {
      img: "/img/4-1.jpg",
      alt: "강남 달토 룸 환경 - 500평 규모 넓고 쾌적한 가라오케 시설",
      title: "룸 환경과 시설 관리",
      items: [
        "달토는 500평 규모의 넓은 공간을 가지고 있으며 룸 간 간격도 넉넉해서 복잡한 느낌이 없습니다.",
        "각 룸은 지속적으로 위생 관리와 점검을 통해 쾌적한 상태를 유지하고 있으며, 음향 시스템 또한 최신 장비를 기반으로 유지합니다.",
        "노래를 부르는 장소에서 음향 퀄리티는 매우 중요하기 때문에, 정기적으로 장비 점검을 진행하고 있습니다.",
      ],
    },
    {
      img: "/img/4-2.jpg",
      alt: "강남 달토 매니저 서비스 - 경력 10~20년 숙련된 상주 부장",
      title: "상주 부장들의 진행 능력",
      items: [
        "달토의 상주부장은 평균 10~20년 경력을 가진 숙련된 인력들이며, 손님의 성향을 빠르게 파악하는 감각이 뛰어납니다.",
        "어색한 분위기에서는 자연스럽게 분위기를 풀어드리고, 비즈니스 자리에서는 조용하고 편안하게 흐름을 잡아드립니다.",
        "무리한 권유나 강요는 절대 하지 않으며, 손님이 편안한 템포로 즐길 수 있게 돕는 것이 원칙입니다.",
      ],
    },
    {
      img: "/img/4-3.jpg",
      alt: "강남 달토 위치 - 언주역 도보 8분 삼정호텔 내 무료 주차",
      title: "접근성과 편의성",
      items: [
        "언주역 도보 8분 거리의 삼정호텔 내부에 위치해 있어 접근성이 좋고, 무료 주차 및 발렛파킹 지원을 통해 자가용 방문도 부담이 없습니다.",
        "늦은 시간대 방문도 안전하게 이용할 수 있도록 주변 환경도 안정적입니다.",
      ],
    },
    {
      img: "/img/4-4.jpg",
      alt: "강남 달토 투명한 가격 안내 - 정찰제 운영 사전 비용 안내",
      title: "투명한 가격 안내",
      items: [
        "모든 금액과 시스템을 명확히 안내드리고, 예약·문의 과정에서도 빠르고 정확한 의사소통을 통해 불편함 없이 안내해드립니다.",
        "이러한 요소들이 모여 신뢰를 만들고, 꾸준히 재방문을 이끌어낸다고 생각합니다.",
      ],
    },
  ];

  return (
    <section id="sec4" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/70" aria-labelledby="service-heading" data-testid="section-service">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 id="service-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-service-title">
            강남 달토 서비스 안내
          </h2>
          <p className="text-base text-stone-200 mb-3">서비스의 핵심은 화려한 문구보다 실제 현장에서 느껴지는 편안함과 안정감입니다. 운영하면서 가장 많이 들은 칭찬은 "부담이 없다", "자연스럽다", "부장들이 센스 있게 챙겨준다"는 말입니다.</p>
          <p className="text-base text-stone-200">저희는 손님이 오시면 인사부터 자리 안내, 진행 템포, 초이스, 마무리까지 '모든 흐름'을 부드럽게 맞춰드립니다.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
          {services.map((service, idx) => (
            <article key={idx} className="rounded-2xl bg-gradient-to-br from-gold-950 to-gold-950/50 overflow-hidden" data-testid={`card-service-${idx}`}>
              <img src={service.img} alt={service.alt} className="w-full object-cover" loading="lazy" width="400" height="300" />
              <div className="px-6 pt-6 pb-3">
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
              </div>
              <div className="px-6 pb-6">
                <ul>
                  {service.items.map((item, iIdx) => (
                    <li key={iIdx} className={`text-gray-300 ${iIdx < service.items.length - 1 ? "mb-3" : ""}`}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewSection() {
  const reviews = [
    {
      borderColor: "border-green-600",
      textColor: "text-green-400",
      title: '"첫 방문이었는데 기대 이상이었어요"',
      content: "친구 추천으로 방문했는데 룸도 넓고 조용해서 대화하기 좋았고, 노래 부를 때 음향이 좋아서 기분 좋았습니다. 매니저님이 너무 과하지 않게 자연스럽게 챙겨주셔서 부담이 없었어요. 강남에서 이런 느낌의 가라오케는 흔치 않은 것 같아요. 달토 추천합니다.",
      author: "첫 방문 고객",
    },
    {
      borderColor: "border-sky-600",
      textColor: "text-sky-400",
      title: '"접대 자리였는데 진행이 깔끔했습니다"',
      content: "비즈니스 손님 모시는 자리라 신경 쓰였는데, 매니저님이 센스 있게 조용히 챙겨주시고 필요할 때만 도와주셔서 굉장히 매끄럽게 마무리되었습니다. 손님들도 만족해서 다음에도 여기로 오기로 했습니다.",
      author: "비즈니스 접대 고객",
    },
    {
      borderColor: "border-indigo-600",
      textColor: "text-indigo-400",
      title: '"분위기, 가격, 서비스 삼박자 조화"',
      content: '몇 번 방문했는데 갈 때마다 항상 일정한 퀄리티를 유지합니다. 강남 달토 가격도 투명하고, 달리는토끼라는 이름값 그대로 안정적인 운영이 좋았습니다. 회식이나 모임 잡기에도 딱 좋아요.',
      author: "단골 고객",
    },
  ];

  return (
    <section id="sec5" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/95" aria-labelledby="review-heading" data-testid="section-review">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 id="review-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-review-title">
            강남 달토 후기 · 이용 후기
          </h2>
          <p className="text-base text-stone-200 mb-3">처음 방문하시는 분들이 걱정하는 부분은 '어색함'인데, <strong>달토</strong>는 그 부분을 가장 잘 해결해드립니다.</p>
          <p className="text-base text-stone-200">입장부터 진행까지 흐름이 자연스러워서, 처음이신 분들도 쉽게 분위기에 녹아듭니다.</p>
        </div>
        <ul className="mx-auto my-8 max-w-lg text-center">
          {reviews.map((review, idx) => (
            <li key={idx} className={`p-8 rounded-[2rem] bg-black/80 border-2 ${review.borderColor} ${idx < reviews.length - 1 ? "mb-3" : ""}`} data-testid={`review-${idx}`}>
              <strong className={`block mb-3 text-xl ${review.textColor}`}>{review.title}</strong>
              <p className="text-stone-200">{review.content}</p>
              <cite className="block mt-3 text-sm text-stone-400 not-italic">- {review.author}</cite>
            </li>
          ))}
        </ul>
        <div className="text-center">
          <p className="text-base text-stone-200 mb-3"><strong>달토</strong>는 후기에서 알 수 있듯, 화려한 서비스나 과한 분위기보다는 자연스럽고 편안한 진행을 더 중요하게 생각합니다.</p>
          <p className="text-base text-stone-200">그래서 단골 손님들이 많고, 단체나 접대 자리에도 꾸준히 선택받고 있습니다.</p>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      question: "강남 달토 가격(주대)은 얼마인가요?",
      answer: "강남 달토 주대는 1부 기준 180,000원~200,000원, 2부 기준 150,000원입니다. T/C(기본 60분)는 130,000원이며, 연장 시 150,000원입니다. 기본 세팅(물, 음료, 맥주)이 포함되어 있으며, 모든 비용은 사전에 투명하게 안내드립니다. 예산에 맞춘 맞춤 구성도 가능하니 편하게 문의해주세요.",
    },
    {
      question: "강남 달토(달리는토끼) 위치가 어디인가요?",
      answer: "강남 달토는 역삼동 삼정호텔 내부에 위치해 있습니다. 강남역 8번 출구에서 도보 약 8분, 언주역에서 도보 8분 거리이며, 호텔 내 무료 주차 및 발렛파킹을 지원합니다. 늦은 시간에도 안전하게 이용하실 수 있는 위치입니다.",
    },
    {
      question: "강남 달토 예약은 어떻게 하나요?",
      answer: "강남 달토 예약은 전화(010-2303-3778), 텔레그램(@hscompanyshs), 카카오톡(tlsgustlra)으로 365일 24시간 가능합니다. 방문 목적, 예정 시간, 인원 수만 알려주시면 맞춤 안내를 드립니다. 사전 예약 시 시간대별 할인 혜택도 제공됩니다.",
    },
    {
      question: "강남 달토 T/C 시스템은 어떻게 운영되나요?",
      answer: "강남 달토는 기본 60분 단위(T/C)로 운영됩니다. 입장 시 담당 부장이 동행하여 안내하고, 기본 세팅(물, 음료, 맥주) 후 룸 초이스를 진행합니다. 연장도 60분 단위이며, 모든 추가 비용은 반드시 사전 동의 후 진행하여 예상치 못한 추가 요금이 발생하지 않습니다.",
    },
    {
      question: "처음 방문인데 괜찮을까요?",
      answer: "네, 강남 달토는 처음 방문하시는 분들도 편안하게 이용하실 수 있습니다. 평균 10~20년 경력의 숙련된 매니저가 자연스럽게 안내해드리며, 강요나 과한 진행 없이 손님 맞춤 템포로 진행합니다. '처음 와도 어색하지 않고 편하다'는 후기가 가장 많으며, 재방문율 90% 이상이 이를 증명합니다.",
    },
    {
      question: "강남 달토 규모와 시설은 어떤가요?",
      answer: "강남 달토는 500평 규모의 넓은 공간으로, 룸 간 간격이 넉넉하여 프라이버시가 보장됩니다. 최신 음향 장비를 갖추고 있으며, 정기적인 점검과 위생 관리를 통해 항상 쾌적한 환경을 유지합니다. 노래방 음향 퀄리티를 중요하게 생각하는 분들에게 특히 만족도가 높습니다.",
    },
    {
      question: "비즈니스 접대 자리로도 적합한가요?",
      answer: "네, 강남 달토는 비즈니스 접대에 특화되어 있습니다. 숙련된 매니저가 비즈니스 자리의 흐름을 파악하여 조용하고 편안하게 진행하며, 과한 진행이나 강요 없이 상황에 맞춤 서비스를 제공합니다. 500평 넓은 공간과 삼정호텔 내 위치로 격에 맞는 장소이며, 주차/발렛도 편리합니다.",
    },
    {
      question: "주차가 가능한가요?",
      answer: "네, 강남 달토는 삼정호텔 내에 위치해 있어 무료 주차 및 발렛파킹이 가능합니다. 자가용으로 방문하시는 분들도 부담 없이 이용하실 수 있습니다. 예약 시 주차 필요 여부를 말씀해주시면 더욱 편리하게 안내해드립니다.",
    },
  ];

  return (
    <section id="sec-faq" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/70" aria-labelledby="faq-heading" data-testid="section-faq">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 id="faq-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-faq-title">
            강남 달토 자주 묻는 질문 (FAQ)
          </h2>
          <p className="text-base text-stone-200"><strong>강남 달토</strong>에 대해 가장 많이 문의하시는 내용을 정리했습니다.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gold-400/30 rounded-xl overflow-hidden" data-testid={`faq-item-${idx}`}>
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-stone-100 font-semibold text-lg"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                aria-expanded={openIdx === idx}
                data-testid={`button-faq-${idx}`}
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-gold-400 flex-shrink-0 transition-transform duration-300 ${openIdx === idx ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${openIdx === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <p className="px-6 pb-5 text-stone-300 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReservationSection() {
  return (
    <section id="sec6" className="scroll-mt-14 py-24 md:py-32 bg-stone-950/95" aria-labelledby="reservation-heading" data-testid="section-reservation">
      <div className="max-w-7xl mx-auto px-6">
        <h2 id="reservation-heading" className="font-display text-3xl md:text-4xl mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gold-300 to-gold-500" data-testid="text-reservation-title">
          강남 달토 예약 안내
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <p className="text-base text-stone-200 mb-3"><strong>강남 달토 예약</strong>은 매우 간단하며, 전화 또는 카카오톡 문의를 통해 빠르게 안내받으실 수 있습니다. 예약 과정에서는 이용 목적(회식 / 접대 / 친구 모임 등), 방문 예정 시간, 인원 수 정도만 알려주시면 가장 적합한 구성으로 안내드릴 수 있습니다. 특히 <strong>강남 달토 가격</strong>, <strong>강남 달토 주대</strong>가 궁금한 분들은 예약 단계에서 자세하게 안내받을 수 있어 더 편리합니다.</p>
            <p className="text-base text-stone-200 mb-3">예약하실 때는 "편하게 이야기한다"는 느낌으로 문의하셔도 괜찮아요. 견적 문의한다고 해서 바로 예약을 강요하거나 부담을 드리는 일은 절대 없습니다. 오히려 원하시는 예산대가 있다면 그 금액 안에서 가장 만족스러운 구성을 만들어드리는 것을 원칙으로 하고 있습니다.</p>
            <p className="text-base text-stone-200 mb-3"><strong>달토</strong>는 사전 예약 시 시간대별 혜택이 제공되는 경우도 있어, 당일 방문보다 미리 예약하시면 더 합리적인 금액으로 이용 가능할 때가 많습니다. 주차가 필요한 경우에도 미리 말씀해주시면 호텔 내 발렛 및 주차 안내까지 동시에 도와드립니다.</p>
            <p className="text-base text-stone-200 mb-3">또한 첫 방문하는 분들을 위해 입장 동선, 시스템, 이용 흐름을 간단하게 설명드리고 있어 처음이신 분들도 어렵지 않게 이용하실 수 있습니다. 탐색 단계에서도 부담 없이 문의만 주셔도 되며, 필요 시 "오늘 사이즈와 상황 어떤가요?", "자리 여유 있나요?" 같은 단순 체크도 가능합니다.</p>
            <p className="text-base text-stone-200">예약은 언제든지 가능하며, 늦은 시간에도 응대가 가능합니다. 정확한 안내, 부담 없는 상담, 그리고 손님 입장에서 편한 진행. 이 세 가지를 지키는 것이 <strong>달토</strong> 예약 서비스의 핵심입니다. 궁금한 점은 어떤 것이든 편하게 문의해주세요.</p>
          </div>
          <div>
            <address className="h-full flex flex-col justify-center gap-3 not-italic">
              <a href="tel:010-2303-3778" className="block mx-3 px-5 py-3 rounded-full bg-gold-600 text-black text-center text-lg font-bold" data-testid="link-phone" aria-label="강남 달토 전화 예약 010-2303-3778">
                <Phone className="inline-block w-5 h-5 mr-2" />
                전화번호 010-2303-3778
              </a>
              <a href="https://t.me/hscompanyshs" target="_blank" rel="noopener noreferrer" className="block mx-3 px-5 py-3 rounded-full bg-gold-600 text-black text-center text-lg font-bold" data-testid="link-telegram" aria-label="강남 달토 텔레그램 예약 @hscompanyshs">
                <Send className="inline-block w-5 h-5 mr-2" />
                텔레그램 @hscompanyshs
              </a>
              <span className="block mx-3 px-5 py-3 rounded-full bg-gold-600 text-black text-center text-lg font-bold" data-testid="text-kakao" aria-label="강남 달토 카카오톡 예약 tlsgustlra">
                <MessageCircle className="inline-block w-5 h-5 mr-2" />
                카카오톡 tlsgustlra
              </span>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="fixed bottom-0 w-full py-6 md:py-10 text-center z-40" role="contentinfo" data-testid="footer">
      <a
        href="tel:010-2303-3778"
        className="inline-flex items-center gap-2 p-4 md:ps-7 text-2xl md:text-3xl rounded-full text-black bg-gradient-to-r from-gold-400 to-gold-700 shadow-xl font-display"
        aria-label="강남 달토 전화 상담 010-2303-3778"
        data-testid="link-footer-phone"
      >
        <Phone className="w-6 h-6" />
        <span className="px-4 py-2 inline-block rounded-full text-gold-500 bg-black">
          <strong className="font-normal">010-2303-3778</strong>
        </span>
      </a>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-animate");
        }
      });
    }, observerOptions);
    document.querySelectorAll(".aos-init").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-stone-900 text-stone-200 bg-cover bg-center bg-top bg-fixed" style={{ backgroundImage: "url('/img/bg.jpg')" }}>
      <Header />
      <main className="overflow-hidden pb-24">
        <HeroSection />
        <IntroSection />
        <SystemSection />
        <PriceSection />
        <ServiceSection />
        <ReviewSection />
        <FAQSection />
        <ReservationSection />
      </main>
      <Footer />
    </div>
  );
}
