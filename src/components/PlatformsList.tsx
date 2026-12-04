import { useState, useRef, useEffect } from "react";
import PlatformCard from "./PlatformCard";

const PlatformsList = () => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const videoLinks = [
    { label: "Bengali", url: "https://www.youtube.com/watch?v=y7O2BNodoag" },
    { label: "Hindi", url: "https://www.youtube.com/watch?v=H6nxpLD2OLI" },
    { label: "English", url: "https://youtu.be/CyfcZ5ZXOvU" },
  ];
  const sharedAppNotes = `GOOD TO KNOW
• Read-only programs are labelled; analytics never place an order.
• Orders run only from programs you start, on your own account, with PositionGuard and MarginGuard blocking duplicate entries and blind re-entry.
• Paper-trading mode with charge-adjusted P&L for practice.
• Free trial on first install; activation is per device.`;
  const sharedDisclaimer = `An analytical and execution tool for your own trading account. Not investment advice, and no outcome is promised. Derivatives and commodity trading carry a risk of loss. Independent product: not affiliated with, endorsed by, or sponsored by the broker whose account it connects to.`;
  const platforms = [
    {
      name: "Zerodha – on Unofficial API",
      api: "Unofficial KiteConnect API",
      description:
        "Intelligent automatic connectivity to Zerodha, eliminating tedious two-way verifications. Supports NSE, F&O, and MCX for commodity trading until 11:30 PM.",
      features: [
        "Seamless KiteConnect API integration",
        "Auto-connect without 2FA hassle",
        "NSE, F&O, and MCX support",
        "Extended trading hours (Mon-Fri till 11:30 PM)",
        "Real-time execution and monitoring",
      ],
      size: "2.7 GB",
      link: "/zerodha",
      downloadLink: "https://form.jotform.com/biswajitdvc/zerodha-customer-registration-form",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1--8_RM1zsymIl1YUtvInTt1WmhzGd_2S",
      appDescription: `EasyTrading4Zerodha is a desktop-grade trading workbench rebuilt for Android. Sign in with your own Zerodha account and 48 analysis and execution programs open behind one dashboard, arranged into Order Flows, Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Order flows — 13 scripted entries: sell-then-buy, buy-then-sell, target-achieved variants for CE and PE, a short straddle at any strike, an auto-LTP repeat loop, and adaptive indicator trading that chases a confirmed trend and trails a stop by ATR.
• Strategy spreads — 11 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts and backtests — option chain with open interest and put/call ratio; VWAP/TWAP against price; major-stock volume and price-difference panels; six-strategy backtests with charges, win rate, profit factor and drawdown.
• Performance — today's realised and unrealised P&L, plus date-range statements broken down by brokerage, STT, exchange charges, GST and stamp.

HOW YOU CONNECT
Sign in with your Zerodha user ID and password; no token to copy or paste. The session is held on the device and refreshed when it expires.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "Zerodha – on Official API",
      api: "Official KiteConnect API",
      description:
        "Intelligent automatic connectivity to Zerodha using the Official KiteConnect API. Supports NSE, F&O, and MCX for commodity trading until 11:30 PM.",
      features: [
        "Seamless KiteConnect API integration",
        "Auto-connect without 2FA hassle",
        "NSE, F&O, and MCX support",
        "Extended trading hours (Mon-Fri till 11:30 PM)",
        "Real-time execution and monitoring",
      ],
      size: "2.7 GB",
      link: "/zerodha-official",
      downloadLink: "https://form.jotform.com/261336490212450",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1qbSil8BIBs22QRDk_95mN514lnFILh2q",
      appDescription: `EZTR4ZERODHA is a desktop-grade trading workbench rebuilt for Android, built on Zerodha Kite Connect. Sign in with your own Kite account and 49 analysis and execution programs open behind one dashboard, arranged into Order Flows, Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Order flows — 13 scripted entries: sell-then-buy, buy-then-sell, target-achieved variants for CE and PE, a short straddle at any strike, an auto-LTP repeat loop, and adaptive indicator trading with a trailing stop.
• Strategy spreads — 11 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Live market graphs — option chain with open interest and put/call ratio, VWAP/TWAP with higher-high/lower-low structure, and a six-strategy consensus panel that shows each indicator's vote instead of averaging them.
• Backtests and news — multi-strategy backtests with realistic charges, win rate, profit factor and drawdown, plus a digest of the past five days of stock news for followed instruments.
• Performance — today's realised and unrealised P&L plus date-range statements broken down by brokerage, STT, exchange charges, GST and stamp.

HOW YOU CONNECT
Kite Connect login: open the redirect URL in your browser, copy the request_token and paste it into the app. A Kite Connect API subscription from Zerodha is required for this build.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "Groww",
      api: "Trading API",
      description:
        "Fully optimized for Groww platform with smooth integration. Currently supports NSE and F&O segments with intelligent auto-connectivity.",
      features: [
        "Smooth Groww API integration",
        "Automatic connectivity feature",
        "NSE and F&O segment support",
        "Professional trading interface",
        "Advanced risk management",
      ],
      size: "2.7 GB",
      link: "/groww",
      downloadLink: "https://form.jotform.com/253095948424466",
      limitations: "Note: Groww Trading API requires paid subscription for access.",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1nQ812udmQMKFI0R1vVxy4vhjrFc213TZ",
      appDescription: `EasyTrading4Groww is a desktop-grade trading workbench rebuilt for Android. Sign in to your Groww account and 38 analysis and execution programs open behind one dashboard, arranged into Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Strategy spreads — 12 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, covered call, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Execution — adaptive indicator trading that chases a confirmed trend and trails a stop by ATR, and an auto-predicted crude oil / natural gas options flow, both with PositionGuard and MarginGuard.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts — option chain with open interest and put/call ratio, VWAP/TWAP against price with higher-high/lower-low structure, major-stock volume and price-difference panels, and yesterday's close against today's open.
• Performance — today's realised and unrealised P&L, date-range statements broken down by brokerage, STT, exchange charges, GST and stamp, and a count of how far MCX instruments travel between price points.

HOW YOU CONNECT
Sign in with your Groww credentials in the app. The session stays on the device and is refreshed when it expires.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "Angel One",
      api: "SmartAPI",
      description:
        "Optimized for Angel One platform with SmartAPI integration. Eliminates two-way verification hassles for seamless trading experience.",
      features: [
        "SmartAPI integration",
        "Auto-connect with Angel One",
        "Multi-segment trading support",
        "Intelligent signal processing",
        "Real-time market data",
      ],
      size: "2.1 GB",
      link: "/angel-one",
      downloadLink: "https://form.jotform.com/biswajitdvc/angle-customer-registration-form",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1eIFzgli-nR0tclYS9qiJVWSUZKW7FwB1",
      appDescription: `EasyTrading4Angle is a desktop-grade trading workbench rebuilt for Android. Sign in to your Angel One account and 37 analysis and execution programs open behind one dashboard, arranged into Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Strategy spreads — 12 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, covered call, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Execution — adaptive indicator trading with an ATR trailing stop, an auto-LTP repeat loop that re-fires an entry at your price, and an auto-predicted crude oil / natural gas options flow, all with PositionGuard and MarginGuard.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts — option chain with open interest and put/call ratio, VWAP/TWAP against price with higher-high/lower-low structure, major-stock volume and price-difference panels, and yesterday's close against today's open.
• Performance — today's realised and unrealised P&L, date-range statements broken down by brokerage, STT, exchange charges, GST and stamp, and a count of how far MCX instruments travel between price points.

HOW YOU CONNECT
Angel One login uses SmartConnect with TOTP. Place EasyTrading_Credentials.json in your phone's Download folder and the app picks it up on launch.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "Upstox",
      api: "Native API",
      description:
        "Fully optimized for Upstox platform with native API integration. Provides intelligent automatic connectivity for hassle-free trading.",
      features: [
        "Native API integration",
        "Auto-connectivity feature",
        "Multi-market support",
        "Advanced order management",
        "Professional analytics",
      ],
      size: "2.1 GB",
      link: "/upstox",
      downloadLink: "https://form.jotform.com/biswajitdvc/upstox-customer-registration-form",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1zGK9euq0I10bhEOby3H8LKcW2qVx46Zt",
      appDescription: `EasyTrading4Upstox is a desktop-grade trading workbench rebuilt for Android. Sign in to your Upstox account and 37 analysis and execution programs open behind one dashboard, arranged into Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Strategy spreads — 12 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, covered call, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Execution — adaptive indicator trading that chases a confirmed trend and trails a stop by ATR, and an auto-predicted crude oil / natural gas options flow, both with PositionGuard and MarginGuard.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts — option chain with open interest and put/call ratio, VWAP/TWAP against price with higher-high/lower-low structure, major-stock volume and price-difference panels, and yesterday's close against today's open.
• Performance — today's realised and unrealised P&L, and date-range statements broken down by brokerage, STT, exchange charges, GST and stamp.

HOW YOU CONNECT
Upstox login: a credential file is written to your phone's Download folder after the browser redirect — copy it into the app once and the session is restored on later launches.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "5Paisa",
      api: "XtreamAPI",
      description:
        "Optimized for 5paisa platform with XtreamAPI. Smart auto-connectivity eliminates verification hassles for efficient trading operations.",
      features: [
        "XtreamAPI integration",
        "Automatic connectivity",
        "Comprehensive market access",
        "Fast execution engine",
        "Real-time portfolio tracking",
      ],
      size: "2.1 GB",
      link: "/5paisa",
      downloadLink: "https://form.jotform.com/252822152070447",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1VTmYZ-dxEmN2fOzN_T2quSN4M9lu7laO",
      appDescription: `EasyTrading45paisa is a desktop-grade trading workbench rebuilt for Android. Sign in to your 5paisa account and 38 analysis and execution programs open behind one dashboard, arranged into Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Strategy spreads — 12 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, covered call, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Execution — adaptive indicator trading that chases a confirmed trend and trails a stop by ATR, and an auto-predicted crude oil / natural gas options flow, both with PositionGuard and MarginGuard.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts — option chain with open interest and put/call ratio, VWAP/TWAP against price with higher-high/lower-low structure, major-stock volume and price-difference panels, and yesterday's close against today's open.
• Performance — today's realised and unrealised P&L, date-range statements broken down by brokerage, STT, exchange charges, GST and stamp, and a count of how far MCX instruments travel between price points.

HOW YOU CONNECT
5paisa login: complete the browser redirect, copy the returned URL and paste it into the app once. The session is stored on the device afterwards.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
    {
      name: "Dhan",
      api: "DhanHQ Trading API",
      description:
        "Purpose-built for Dhan with the DhanHQ Trading API. Ultra-low-latency execution and intelligent auto-connectivity across NSE, F&O and MCX segments.",
      features: [
        "DhanHQ Trading API integration",
        "Auto-connect without 2FA hassle",
        "NSE, F&O and MCX support",
        "Low-latency order routing",
        "Real-time analytics and risk management",
      ],
      size: "2.7 GB",
      link: "/dhan",
      downloadLink: "https://drive.google.com/file/d/1-fHwG7IbDh8TsFxXUkyaOfmu5v_40JIE/view?usp=drive_link",
      appDownloadLink: "https://drive.google.com/uc?export=download&id=1ITOdW5ownauacTtnz49LW-Qx-sDJLf0A",
      appDescription: `EasyTrading4Dhan is a desktop-grade trading workbench rebuilt for Android. Sign in with your own Dhan account and 49 analysis and execution programs open behind one dashboard, arranged into Order Flows, Strategy Spreads, Signal Prediction, Charts and Performance.

WHAT YOU CAN DO
• Order flows — 13 scripted entries: sell-then-buy, buy-then-sell, target-achieved variants for CE and PE, a short straddle at any strike, an auto-LTP repeat loop, and adaptive indicator trading that chases a confirmed trend and trails a stop by ATR.
• Strategy spreads — 12 option structures (bull call, bear put, iron condor, butterfly, calendar, diagonal, ratio, box, covered call, straddle, strangle, condor) with leg-by-leg strikes, auto-fill ATM and a live payoff table.
• Signals — ADX, Bollinger, EMA, MACD/RSI, Fibonacci, Ichimoku, Supertrend, MCX and forex predictors, and ML verdicts that state their own confidence.
• Charts and backtests — option chain with open interest, greeks and implied volatility; VWAP/TWAP against price with higher-high/lower-low structure; six-strategy backtests with charges, win rate, profit factor and drawdown.
• Performance — today's realised and unrealised P&L, plus date-range statements broken down by brokerage, STT, exchange charges, GST and stamp.

HOW YOU CONNECT
Client ID and TOTP from your Dhan profile. The session token stays on the device and is refreshed when it expires; credentials go to Dhan's own API and nowhere else.

${sharedAppNotes}

${sharedDisclaimer}`,
    },
  ];

  return (
    <section id="platforms" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
  <h2 className="text-4xl md:text-5xl font-bold mb-4">
    Choose Your{" "}
    <span className="bg-gradient-primary bg-clip-text text-transparent">
      Trading Platform
    </span>
  </h2>

  <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
    Optimized versions for all major Indian trading platforms with seamless integration
  </p>

  <div className="mt-6 relative inline-block" ref={menuRef}>
    <button
      onClick={() => setShowLangMenu(!showLangMenu)}
      className="
        bg-gradient-to-r from-blue-600 to-teal-400
        text-white font-semibold text-lg
        px-8 py-4 rounded-xl shadow-xl
        hover:scale-105 hover:shadow-2xl
        transition-all duration-300
      "
    >
      🎥 Watch Video Tutorial
    </button>
    {showLangMenu && (
      <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg z-50 overflow-hidden">
        {videoLinks.map((item) => (
          <a
            key={item.label}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setShowLangMenu(false)}
            className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    )}
  </div>
</div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {platforms.map((platform, index) => (
            <PlatformCard key={index} {...platform} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlatformsList;
