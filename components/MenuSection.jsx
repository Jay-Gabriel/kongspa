const MenuSection = () => {
  const motion = window.Motion.motion;
  const AnimatePresence = window.Motion.AnimatePresence;
  const AmbientImage = window.AmbientImage;

  const posters = [
    {
      id: "services",
      label: "Service Menu",
      src: "image/menu_services.jpg",
      alt: "KongKo Spa Service Menu"
    },
    {
      id: "combo-waxing",
      label: "Combo & Waxing",
      src: "image/menu_combo_waxing.jpg",
      alt: "KongKo Spa Combo & Waxing Menu"
    },
    {
      id: "overview",
      label: "Overview",
      src: "image/menu_overview.jpg",
      alt: "KongKo Spa Services Overview"
    }
  ];

  const tabs = [
    { id: "all", label: "All / Tất Cả" },
    { id: "services", label: "Services" },
    { id: "combo", label: "Combo" },
    { id: "waxing", label: "Waxing" }
  ];

  const categories = [
    {
      id: "body-relaxing",
      group: "services",
      title: "Body Relaxing Massage (Massage Body Thư Giãn)",
      description:
        "A relaxing full-body massage to release tension and restore your energy. / Massage toàn thân giúp thư giãn và phục hồi năng lượng.",
      items: [
        { name: "60 Minutes", vietnamese: "Massage Body Thư Giãn 60 Phút", price: "490.000đ" },
        { name: "75 Minutes", vietnamese: "Massage Body Thư Giãn 75 Phút", price: "600.000đ" },
        { name: "90 Minutes", vietnamese: "Massage Body Thư Giãn 90 Phút", price: "730.000đ" },
        { name: "120 Minutes", vietnamese: "Massage Body Thư Giãn 120 Phút", price: "970.000đ" }
      ]
    },
    {
      id: "four-hands",
      group: "services",
      title: "Four Hands Massage (Massage 4 Tay)",
      description:
        "A unique synchronized massage by two therapists. / Trải nghiệm massage đồng bộ bởi hai kỹ thuật viên.",
      items: [
        { name: "60 Minutes", vietnamese: "Massage 4 Tay 60 Phút", price: "1.000.000đ" },
        { name: "75 Minutes", vietnamese: "Massage 4 Tay 75 Phút", price: "1.250.000đ" },
        { name: "90 Minutes", vietnamese: "Massage 4 Tay 90 Phút", price: "1.500.000đ" },
        { name: "120 Minutes", vietnamese: "Massage 4 Tay 120 Phút", price: "2.000.000đ" }
      ]
    },
    {
      id: "hairwash-facial",
      group: "services",
      title: "Herbal Hair Wash & Facial (Gội Đầu Dưỡng Sinh & Chăm Sóc Da Mặt)",
      description:
        "Relaxing herbal hair wash combined with facial care. / Gội đầu dưỡng sinh kết hợp chăm sóc da mặt.",
      items: [
        { name: "30 Minutes (Only Hairwash)", vietnamese: "Chỉ gội đầu (30 phút)", price: "250.000đ" },
        { name: "60 Minutes (Facial & Hair Wash)", vietnamese: "Chăm sóc mặt và gội đầu (60 phút)", price: "550.000đ" }
      ]
    },
    {
      id: "deep-muscle",
      group: "services",
      title: "Deep Muscle Release Therapy (Trị Liệu Giãn Cơ Chuyên Sâu)",
      description:
        "Muscle stretching, acupuncture and cupping therapy. / Giãn cơ, châm cứu, giác hơi.",
      items: [
        { name: "1 Hour Session", vietnamese: "Trị liệu giãn cơ chuyên sâu (1 giờ)", price: "700.000đ" },
        { name: "Package — 7 Sessions", vietnamese: "Liệu trình 7 buổi", price: "3.900.000đ" }
      ]
    },
    {
      id: "cupping-scrub",
      group: "services",
      title: "Cupping Therapy & Full Body Scrub (Giác Hơi & Tẩy Da Chết Toàn Thân)",
      items: [
        {
          name: "Cupping Therapy",
          vietnamese: "Giác hơi — Hỗ trợ thư giãn, giảm căng cơ",
          price: "250.000đ"
        },
        {
          name: "Full Body Scrub",
          vietnamese: "Tẩy da chết toàn thân — Loại bỏ da chết, giúp da mịn màng",
          price: "250.000đ"
        }
      ]
    },
    {
      id: "combo-services",
      group: "combo",
      title: "Combo Services (Dịch Vụ Combo)",
      items: [
        {
          name: "COMBO 1 — 60 min Massage + (Hairwash or Scrub or Cupping Therapy)",
          vietnamese: "60 phút massage + (Gội đầu hoặc Tẩy da chết hoặc Giác hơi)",
          price: "650.000đ"
        },
        {
          name: "COMBO 2 — 75 min Massage + (Hairwash or Scrub or Cupping Therapy)",
          vietnamese: "75 phút massage + (Gội đầu hoặc Tẩy da chết hoặc Giác hơi)",
          price: "780.000đ"
        },
        {
          name: "COMBO 3 — 90 min Massage + (Hairwash or Scrub or Cupping Therapy)",
          vietnamese: "90 phút massage + (Gội đầu hoặc Tẩy da chết hoặc Giác hơi)",
          price: "880.000đ"
        },
        {
          name: "COMBO 4 — 120 min Massage + (Hairwash or Scrub or Cupping Therapy)",
          vietnamese: "120 phút massage + (Gội đầu hoặc Tẩy da chết hoặc Giác hơi)",
          price: "1.100.000đ"
        }
      ]
    },
    {
      id: "waxing-service",
      group: "waxing",
      layout: "grid",
      title: "Waxing Service (Dịch Vụ Triệt Lông)",
      items: [
        { name: "Ear Hair", vietnamese: "Triệt lông tai", price: "100.000đ" },
        { name: "Moustache", vietnamese: "Triệt ria mép", price: "150.000đ" },
        { name: "Chin", vietnamese: "Triệt cằm", price: "150.000đ" },
        { name: "Underarms", vietnamese: "Triệt lông nách", price: "200.000đ" },
        { name: "Chest", vietnamese: "Triệt ngực", price: "300.000đ" },
        { name: "Abdomen", vietnamese: "Triệt bụng", price: "300.000đ" },
        { name: "Back", vietnamese: "Triệt lưng", price: "600.000đ+" },
        { name: "Shoulders", vietnamese: "Triệt vai", price: "150.000đ" },
        { name: "Arms", vietnamese: "Triệt tay", price: "400.000đ" },
        { name: "Legs", vietnamese: "Triệt chân", price: "450.000đ – 600.000đ" },
        { name: "Bikini", vietnamese: "Triệt vùng bikini", price: "500.000đ" },
        { name: "Buttocks", vietnamese: "Triệt mông", price: "400.000đ" },
        { name: "Full Body", vietnamese: "Triệt toàn thân", price: "1.500.000đ – 2.000.000đ" }
      ]
    }
  ];

  const [activeTab, setActiveTab] = React.useState("all");
  const [activePosterIdx, setActivePosterIdx] = React.useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "services") {
      setActivePosterIdx(0);
    } else if (tabId === "combo" || tabId === "waxing") {
      setActivePosterIdx(1);
    }
  };

  const visibleCategories =
    activeTab === "all"
      ? categories
      : categories.filter((cat) => cat.group === activeTab);

  const activePoster = posters[activePosterIdx] || posters[0];

  return (
    <section
      id="menu"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background Image using image_massage.jpg with Ken Burns and dark overlay */}
      <AmbientImage src="image/image_massage.jpg" alt="Relaxing Massage Session" />
      <div className="absolute inset-0 bg-black/80 pointer-events-none z-0" />

      {/* Content Container */}
      <div className="relative z-10 px-6 md:px-16 lg:px-20 pt-28 pb-16 flex flex-col min-h-screen justify-between max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs md:text-sm font-body text-gold tracking-[0.2em] uppercase mb-4"
            >
              // Ritual Guide & Menu
            </motion.p>
            <motion.h2
              initial={{ filter: "blur(8px)", opacity: 0, y: 20 }}
              whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-heading italic text-white text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-2px]"
            >
              Menu & <span className="text-gold">Rituals</span>
            </motion.h2>
            <p className="text-xs md:text-sm font-body text-gold-light/80 tracking-wider mt-4">
              All prices are in Vietnamese Dong (VND) • Đơn giá tính bằng VNĐ
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-body font-medium transition-all duration-300 border ${
                    isActive
                      ? "bg-gold text-black border-gold shadow-lg shadow-gold/20"
                      : "smoked-glass text-white/80 border-gold/20 hover:border-gold/50 hover:text-gold-light"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Booklet + Digital List Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-1">
          {/* Left: Booklet Gallery (5 cols, sticky on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start flex flex-col items-center gap-4"
          >
            {/* Poster Switcher Buttons */}
            <div className="flex flex-wrap justify-center gap-2 w-full max-w-md">
              {posters.map((poster, idx) => {
                const isSelected = idx === activePosterIdx;
                return (
                  <button
                    key={poster.id}
                    onClick={() => setActivePosterIdx(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-300 border ${
                      isSelected
                        ? "bg-gold/20 text-gold-light border-gold/60"
                        : "smoked-glass text-white/60 border-white/10 hover:text-white hover:border-gold/30"
                    }`}
                  >
                    {poster.label}
                  </button>
                );
              })}
            </div>

            {/* Main Poster Frame (Click to expand) */}
            <div
              onClick={() => setIsLightboxOpen(true)}
              className="relative rounded-2xl overflow-hidden border border-gold/25 p-2 bg-black/45 backdrop-blur shadow-2xl shadow-black/80 w-full max-w-md cursor-zoom-in group hover:border-gold/50 transition-all duration-300"
            >
              <img
                src={activePoster.src}
                alt={activePoster.alt}
                className="w-full h-auto rounded-xl object-contain shadow-lg border border-gold/10 group-hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                <span className="smoked-glass rounded-full px-4 py-2 text-xs font-semibold text-gold-light border border-gold/20 flex items-center gap-1.5 shadow-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z"
                    />
                  </svg>
                  Click to Expand
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-md">
              {posters.map((poster, idx) => {
                const isSelected = idx === activePosterIdx;
                return (
                  <button
                    key={poster.id}
                    onClick={() => setActivePosterIdx(idx)}
                    className={`relative rounded-xl overflow-hidden border p-1 bg-black/50 transition-all duration-300 ${
                      isSelected
                        ? "border-gold shadow-lg shadow-gold/15 scale-[1.02]"
                        : "border-white/10 opacity-60 hover:opacity-95 hover:border-gold/35"
                    }`}
                    aria-label={`View ${poster.label}`}
                  >
                    <img
                      src={poster.src}
                      alt={poster.alt}
                      className="w-full h-20 object-cover rounded-lg"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Digital Menu list (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center gap-6"
          >
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="smoked-glass rounded-[1.25rem] p-6 border border-gold/5 flex flex-col gap-4"
              >
                <div className="border-b border-gold/15 pb-3">
                  <h3 className="font-heading italic text-gold text-2xl md:text-3xl tracking-wide">
                    {cat.title}
                  </h3>
                  {cat.description && (
                    <p className="text-xs sm:text-sm text-white/60 font-body font-light mt-1">
                      {cat.description}
                    </p>
                  )}
                </div>

                {cat.layout === "grid" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {cat.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-center justify-between border-b border-white/5 pb-2.5 group"
                      >
                        <div className="flex-1 pr-3">
                          <h4 className="text-sm font-semibold text-white/95 group-hover:text-gold transition-colors duration-300">
                            {item.name}
                          </h4>
                          <p className="text-xs text-white/60 font-body font-light mt-0.5 italic">
                            {item.vietnamese}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-gold-light whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3.5">
                    {cat.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-center justify-between border-b border-white/5 pb-2.5 last:border-0 last:pb-0 group"
                      >
                        <div className="flex-1 pr-4">
                          <h4 className="text-base sm:text-sm font-semibold text-white/95 group-hover:text-gold transition-colors duration-300">
                            {item.name}
                          </h4>
                          <p className="text-sm sm:text-xs text-white/60 font-body font-light mt-0.5 italic">
                            {item.vietnamese}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-2 text-right">
                          <span className="text-base sm:text-sm font-semibold text-gold-light whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}

            {/* Minimum Suggested Tip Banner */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="smoked-glass-strong rounded-[1.25rem] p-5 border border-gold/30 text-center flex flex-col gap-1.5 shadow-xl"
            >
              <span className="text-sm sm:text-xs font-bold text-gold uppercase tracking-[0.25em] font-body">
                ✦ Minimum Suggested Tip: 100.000đ ✦
              </span>
              <p className="text-base sm:text-sm font-semibold text-white/95 font-body">
                Mức tip tối thiểu dành cho nhân viên
              </p>
              <p className="text-xs sm:text-xs text-white/75 font-body font-light">
                Tips are entirely voluntary and are only given if you are satisfied with our service.
              </p>
              <p className="text-xs sm:text-xs text-gold-light font-body font-light italic">
                Tiền tip hoàn toàn tự nguyện, quý khách chỉ tip khi cảm thấy hài lòng với chất lượng dịch vụ.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal (AnimatePresence) */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors duration-200 z-50"
              aria-label="Close menu poster"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Expanded Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-3xl max-h-[90vh] overflow-hidden rounded-xl border border-gold/20 p-1 bg-black/80 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePoster.src}
                alt={activePoster.alt}
                className="w-auto h-auto max-w-full max-h-[88vh] object-contain rounded-lg shadow-inner"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

window.MenuSection = MenuSection;
