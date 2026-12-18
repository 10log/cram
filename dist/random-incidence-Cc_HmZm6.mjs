var e = [], t = [];
for (let n = 1; n <= 48; n++) {
	let r = Math.cos(Math.PI * (n - .25) / 48.5), i = 0;
	for (let e = 0; e < 100; e++) {
		let e = 1, t = r;
		for (let n = 2; n <= 48; n++) {
			let i = ((2 * n - 1) * r * t - (n - 1) * e) / n;
			e = t, t = i;
		}
		i = 48 * (r * t - e) / (r * r - 1);
		let n = t / i;
		if (r -= n, Math.abs(n) < 1e-16) break;
	}
	e.push(r), t.push(2 / ((1 - r * r) * i * i));
}
function n(n) {
	let r = Math.PI / 4, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = r * (e[a] + 1), s = Math.cos(o), c = n * s + 1;
		i += t[a] * (4 * n * s / (c * c)) * s;
	}
	return i * r;
}
function r(e) {
	if (!(e > 0)) throw Error(`Impedance must be positive, got ${e}`);
	if (!Number.isFinite(e)) return 0;
	if (Math.abs(e - 1) < .01) return n(e);
	let t, r;
	if (e > 1) {
		let n = Math.sqrt(e * e - 1), i = Math.atanh(Math.sqrt((e - 1) / (e + 1)));
		t = 2 / n * i, r = e / (n * n) - 2 * i / (n * n * n);
	} else {
		let n = Math.sqrt(1 - e * e), i = Math.atan(Math.sqrt((1 - e) / (1 + e)));
		t = 2 / n * i, r = 2 * i / (n * n * n) - e / (n * n);
	}
	return 4 / e * (Math.PI / 2 - 2 * t + r);
}
function i(e, t) {
	return t === 3 ? function(e) {
		if (!(e > 0)) throw Error(`Impedance must be positive, got ${e}`);
		return Number.isFinite(e) ? 8 / e * (1 + 1 / (1 + e) - 2 / e * Math.log1p(e)) : 0;
	}(e) : r(e);
}
function a(e) {
	let t = Math.log(.5), n = Math.log(20), r = (Math.sqrt(5) - 1) / 2, a = (t) => -i(Math.exp(t), e), o = n - r * (n - t), s = t + r * (n - t), c = a(o), l = a(s);
	for (let e = 0; e < 200 && n - t > 1e-13; e++) c < l ? (n = s, s = o, l = c, o = n - r * (n - t), c = a(o)) : (t = o, o = s, c = l, s = t + r * (n - t), l = a(s));
	let u = Math.exp((t + n) / 2);
	return {
		xi: u,
		alpha: i(u, e)
	};
}
var o = {
	2: a(2),
	3: a(3)
};
function s(e) {
	return o[e].alpha;
}
function c(e, t) {
	if (!Number.isFinite(e) || e <= 1e-6) return 1e400;
	let { xi: n, alpha: r } = o[t];
	if (e >= r) return n;
	let a = Math.log(n), s = Math.log(1e12);
	for (let n = 0; n < 200 && s - a > 1e-14; n++) {
		let n = (a + s) / 2;
		i(Math.exp(n), t) > e ? a = n : s = n;
	}
	return Math.exp((a + s) / 2);
}
export { s as n, c as t };

//# sourceMappingURL=random-incidence-Cc_HmZm6.mjs.map