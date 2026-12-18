import * as e from "three";
import { n as t } from "./dir-angle-conversions-xnslx9gD.mjs";
import { i as n, n as r, r as i, t as a } from "./convert-KRbtr2Wz.mjs";
import { r as o } from "./air-attenuation-DeWkmuno.mjs";
import { t as s } from "./geometric-spreading-D_4ls3jX.mjs";
import "./acoustics-Dzd4pfVQ.mjs";
// src/compute/beam-trace/arrival-pressure.ts
function c(e, n, r, i, a) {
	let o = Array(a.length).fill(1);
	if (i.lengthSq() < 1e-20) return o;
	let [s, c] = t(i, r);
	for (let t = 0; t < a.length; t++) try {
		let r = e.getPressureAtPosition(0, a[t], s, c), i = n[t];
		typeof r == "number" && typeof i == "number" && i > 0 && (o[t] = (r / i) ** 2);
	} catch {}
	return o;
}
function l(t, l, u) {
	let { frequencies: d, temperature: f, receiverGain: p = 1, source: m = null, polygonToSurface: h } = u;
	if (l.bandEnergy) {
		let e = i(r(t)), n = l.points.length - 1, o = n >= 1 ? l.points[n].distanceTo(l.points[n - 1]) : l.length, c = s(o), u = Array(d.length);
		for (let t = 0; t < d.length; t++) {
			let n = e[t] * l.bandEnergy[t] * c;
			u[t] = a([n])[0] * p;
		}
		return u;
	}
	let g = s(l.length), _ = i(r(t));
	for (let e = 0; e < _.length; e++) _[e] *= g;
	let v = l.points.length - 1;
	if (v >= 1 && m?.directivityHandler) {
		let t = l.points[v], n = l.points[v - 1], r = new e.Vector3().subVectors(n, t), i = Array(d.length);
		for (let e = 0; e < d.length; e++) i[e] = m.directivityHandler.getPressureAtPosition(0, d[e], 0, 0);
		let a = c(m.directivityHandler, i, m.quaternion, r, d);
		for (let e = 0; e < d.length; e++) _[e] *= a[e];
	}
	let y = 0;
	l.polygonIds.forEach((t, n) => {
		if (t === null) return;
		let r = h?.get(t);
		if (!r) {
			y++;
			return;
		}
		let i = 0;
		if (l.reflections && y < l.reflections.length) i = l.reflections[y].incidenceAngle;
		else if (n > 0 && n < l.points.length - 1) {
			let t = new e.Vector3().subVectors(l.points[n + 1], l.points[n]).normalize(), r = new e.Vector3().subVectors(l.points[n - 1], l.points[n]).normalize(), a = Math.min(1, Math.max(-1, t.dot(r)));
			i = Math.acos(a) / 2;
		}
		y++;
		for (let e = 0; e < d.length; e++) {
			let t = r.reflectionFunction(d[e], i);
			_[e] *= t;
		}
	});
	let b = n(a(_)), x = o(d, f);
	for (let e = 0; e < d.length; e++) b[e] -= x[e] * l.length;
	let S = r(b);
	if (p !== 1) for (let e = 0; e < S.length; e++) S[e] *= p;
	return S;
}
export { c as n, l as t };

//# sourceMappingURL=arrival-pressure-B-_RIgk1.mjs.map