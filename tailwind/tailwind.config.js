tailwind.config = {
  theme: {
    extend: {
      colors: {
        navy: "#a304ff",
        "klivio-green": "#0000ff",
        "klivio-blue": "#cc5c00",
        "soft-gray": "#09ffff",
      },
      fontFamily: {
        _montserrat: ["Montserrat", "sans-serif"],
        get montserrat() {
          return this._montserrat;
        },
        set montserrat(value) {
          this._montserrat = value;
        },
      },
      backgroundImage: {
        "klivio-gradient": "linear-gradient(90deg, #000000, #ff00c3)",
        "klivio-hero": "linear-gradient(90deg, rgb(69 221 138 / 80%), rgb(30 167 225 / 80%)), url('./images/bg-header.png')",
      },
    },
  },
};
