# MCP-TRADINGVIEW 📈🤖

This repository provides an integrated **Model Context Protocol (MCP)** server for **TradingView Desktop**, allowing AI Agents (like Claude, Hermes, Roo) to directly interact with your TradingView charts.

Powered by the robust [`@ferroxlabs/tvcontrol`](https://www.npmjs.com/package/@ferroxlabs/tvcontrol) engine via Chrome DevTools Protocol (CDP).

## ✨ Features

- **Live Vision Reading:** AI can take screenshots of your chart, read quote data, indicator values, and Pine Script lines/labels/boxes automatically.
- **Chart Control:** Change symbols, timeframes, and chart types directly from chat.
- **Indicator Management:** Add, remove, or modify indicator settings on the fly.
- **Backtest Automation:** AI can control the Strategy Tester (Bar Replay), trigger `Next Candle`, and place simulated trades.
- **Pine Script Injection:** AI can write, compile, and deploy Pine Script code directly to your chart.

## 🚀 Setup & Installation

### 1. Requirements
- Node.js (v18+)
- **TradingView Desktop** installed natively (Do **not** use the Snap version on Linux, it blocks CDP. Download the `.deb` or `.exe` directly from TradingView).

### 2. Install Dependencies
Clone this repository and install the NPM packages:
```bash
git clone https://github.com/kaarlyz/MCP-TRADINGVIEW.git
cd MCP-TRADINGVIEW
npm install
```

### 3. Launch TradingView Desktop in Debug Mode
To allow the MCP to connect, you **must** start TradingView Desktop with the Remote Debugging flag:

**Linux:**
```bash
/opt/TradingView/tradingview --remote-debugging-port=9222
```

**Mac:**
```bash
/Applications/TradingView.app/Contents/MacOS/TradingView --remote-debugging-port=9222
```

**Windows:**
```powershell
TradingView.exe --remote-debugging-port=9222
```

## 🔌 Connecting to AI Agents

Add this server to your AI's MCP configuration (e.g., Claude Desktop `claude_desktop_config.json` or Roo Code):

```json
{
  "mcpServers": {
    "tradingview": {
      "command": "node",
      "args": ["/absolute/path/to/MCP-TRADINGVIEW/index.js"]
    }
  }
}
```

## 🛠️ Example AI Prompts
Once connected, try asking your AI:
- *"Screenshot my active TradingView chart and analyze the momentum."*
- *"Change my chart to BINANCE:BTCUSDT on the 15-minute timeframe."*
- *"Draw a green support line at 4375 using Pine Script."*
- *"Start Bar Replay mode on this chart and step forward one candle."*

---
*Disclaimer: Unofficial tool. Not affiliated with TradingView Inc. Ensure your usage complies with TradingView's Terms of Use.*