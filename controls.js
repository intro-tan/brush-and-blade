// Standard Gamepad API layout. Never depend on vendor-specific button numbers.
(function(root) {
  function decode(pad) {
    if (!pad || pad.mapping !== 'standard' || pad.connected === false) return {};
    const pressed = i => !!pad.buttons[i]?.pressed;
    const axis = pad.axes[0] || 0;
    return {
      move: Number(pressed(15) || axis > .35) - Number(pressed(14) || axis < -.35),
      light: pressed(0), heavy: pressed(2), special: pressed(3),
      jump: pressed(5) || pressed(12), dodge: pressed(1), guard: pressed(4), pause: pressed(9)
    };
  }

  function combine(input, pad) {
    if (!pad) return input;
    const result = {...input, move: input.move || pad.move || 0};
    for (const key of ['light','heavy','special','guard','dodge','jump'])
      result[key] = !!(input[key] || pad[key]);
    return result;
  }

  function reader() {
    let held = false;
    return (devices, local) => {
      const pads = Array.from(devices).filter(p => p && p.connected !== false && p.mapping === 'standard')
        .slice(0,local ? 2 : 1).map(decode);
      const down = pads.some(p => p.pause);
      const pause = down && !held;
      held = down;
      return {pads, pause};
    };
  }
  const api = {decode,combine,reader};
  if (typeof module !== 'undefined') module.exports = api;
  else root.PadInput = api;
})(globalThis);
