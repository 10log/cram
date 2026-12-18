import { t as e } from "./solver-BKq-7IpL.mjs";
import * as t from "three";
import { acceleratedRaycast as n, computeBoundsTree as r, disposeBoundsTree as i } from "three-mesh-bvh";
import { S as a, a as o, b as s, j as c, l, n as u, r as d, s as f, t as p, x as m } from "./FileSaver.min-Dp5aJw_v.mjs";
import "./acoustics-Dzd4pfVQ.mjs";
import { t as h } from "./renderer-B79dm6PN.mjs";
import { a as g, g as _, i as v } from "./store-Ctd8ger3.mjs";
import { i as y, n as b, r as x, t as S } from "./convert-KRbtr2Wz.mjs";
import { n as C, t as w } from "./dir-angle-conversions-xnslx9gD.mjs";
import { r as T } from "./air-attenuation-DeWkmuno.mjs";
import { t as E } from "./sound-speed-B3Kgeb8j.mjs";
import { C as D, D as ee, E as te, O as ne, S as re, T as O, _ as k, a as ie, b as ae, c as oe, d as A, f as se, g as ce, h as le, i as ue, l as j, n as de, o as et, r as tt, s as nt, t as rt, u as it, v as M, w as at, x as ot, y as N } from "./diffraction-D5PPvT8z.mjs";
import { i as st, r as ct, t as P } from "./audio-engine-ChHtSVKs.mjs";
import { n as lt, t as ut } from "./image-source-UUbH3Xvq.mjs";
import { a as dt, i as en, n as tn, r as nn, t as rn } from "./export-playback-DxY4HuEI.mjs";
import { n as an, t as on } from "./gpu-context-DAY74KoF.mjs";
// src/compute/raytracer/shaders/points/index.ts
var sn = {
	vs: "attribute vec2 color;\nvarying vec2 vColor;\nuniform float pointScale;\nvoid main() {\n  vColor = color;\n  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );\n  gl_PointSize = pointScale*(color.x/4.0+0.5);\n  gl_Position = projectionMatrix * mvPosition;\n  \n}",
	fs: "varying vec2 vColor;\nuniform float drawStyle;\nuniform int inverted;\nvec3 hsl2rgb(vec3 c)\n{\n    vec3 rgb = clamp( abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0, 0.0, 1.0 );\n\n    return c.z + c.y * (rgb-0.5)*(1.0-abs(2.0*c.z-1.0));\n}\n\nvec3 rgb2hsl( vec3 c ){\n  float h = 0.0;\n	float s = 0.0;\n	float l = 0.0;\n	float r = c.r;\n	float g = c.g;\n	float b = c.b;\n	float cMin = min( r, min( g, b ) );\n	float cMax = max( r, max( g, b ) );\n\n	l = ( cMax + cMin ) / 2.0;\n	if ( cMax > cMin ) {\n		float cDelta = cMax - cMin;\n        \n        //s = l < .05 ? cDelta / ( cMax + cMin ) : cDelta / ( 2.0 - ( cMax + cMin ) ); Original\n		s = l < .0 ? cDelta / ( cMax + cMin ) : cDelta / ( 2.0 - ( cMax + cMin ) );\n        \n		if ( r == cMax ) {\n			h = ( g - b ) / cDelta;\n		} else if ( g == cMax ) {\n			h = 2.0 + ( b - r ) / cDelta;\n		} else {\n			h = 4.0 + ( r - g ) / cDelta;\n		}\n\n		if ( h < 0.0) {\n			h += 6.0;\n		}\n		h = h / 6.0;\n	}\n	return vec3( h, s, l );\n}\n\nvoid main() {\n  vec3 color = vec3(0.0);\n	float alpha = vColor.x;\n  if(drawStyle == 0.0){\n    vec3 col = hsl2rgb(vec3(vColor.x/10.0,0.8, vColor.x));\n    color = col;\n		alpha = vColor.x;\n  }\n  else if(drawStyle == 1.0){\n    vec3 col = hsl2rgb(vec3(vColor.y,vColor.x,vColor.y));\n    vec3 col2 = vec3(vColor.x,vColor.x,1.0-vColor.y);\n    color = col*col2;\n		alpha = vColor.x;\n  }\n	if(inverted != 0){\n		color = vec3(1.0) - color;\n	}\n  gl_FragColor = vec4(color, alpha);\n  \n}"
};
function cn(e) {
	let t = (window.vars ?? (window.vars = {}), window.vars);
	Object.keys(t).forEach((n) => {
		t[n]?.uuid === e && delete t[n];
	});
}
// src/common/observable.ts
var ln = class {
	v;
	constructor(e) {
		this.v = e;
	}
	watchers = /* @__PURE__ */ new Set();
	get value() {
		return this.v;
	}
	set value(e) {
		let t = this.v;
		this.v = e, this.watchers.forEach((e) => e(this.v, t));
	}
	watch(e) {
		return this.watchers.add(e), () => this.watchers.delete(e);
	}
	toJSON() {
		return JSON.stringify(this.v);
	}
	toString() {
		return String(this.v);
	}
}, un = (e) => e instanceof Array ? e : [e];
function dn(e, t) {
	let n = new ln(e);
	return t && un(t).forEach((e) => n.watch(e)), n;
}
// src/compute/raytracer/ray-core.ts
var { abs: er } = Math, tr = new t.Vector3(), nr = new t.Vector3();
new t.Vector3();
var rr = new t.Vector3(), F = new t.Vector3(), ir = new t.Vector3(), I = new t.Vector3(), L = new t.Plane(), R = new t.Vector4(), ar = new t.Vector4(), or = new t.Vector4(), sr = new t.Vector4();
function cr(e, t) {
	return e.getPlane(L), R.set(L.normal.x, L.normal.y, L.normal.z, L.constant), ar.set(t.a.x, t.a.y, t.a.z, 1), or.set(t.b.x, t.b.y, t.b.z, 1), sr.set(t.c.x, t.c.y, t.c.z, 1), R.dot(ar) > 0 || R.dot(or) > 0 || R.dot(sr) > 0;
}
function lr(e, t, n, r, i, a, o, s) {
	let c = et(e, nr, t), l = c && tr.copy(t).multiplyScalar(-1).angleTo(c), u = e.distance, d = n.map((e, t) => e * 10 ** (-r[t] * u / 10)), f = d.reduce((e, t) => e + t, 0), p = d.length > 0 ? f / d.length : 0, m = [...i, {
		object: e.object.parent.uuid,
		angle: l,
		distance: e.distance,
		faceNormal: c ? [
			c.x,
			c.y,
			c.z
		] : [
			e.face.normal.x,
			e.face.normal.y,
			e.face.normal.z
		],
		faceMaterialIndex: e.face.materialIndex,
		faceIndex: e.faceIndex,
		point: [
			e.point.x,
			e.point.y,
			e.point.z
		],
		energy: p,
		bandEnergy: [...d]
	}];
	I.copy(t).normalize().negate();
	let h = [
		I.x,
		I.y,
		I.z
	];
	return {
		chain: m,
		chainLength: m.length,
		intersectedReceiver: !0,
		energy: p,
		bandEnergy: [...d],
		source: a,
		initialPhi: o,
		initialTheta: s,
		arrivalDirection: h
	};
}
function ur(e, t, n, r, i, a, o, s, c, l, u, d, f = 1, p = [], m) {
	o = o.normalize(), e.ray.origin = a, e.ray.direction = o;
	let h = e.intersectObjects(t, !0);
	if (h.length > 0) {
		let a = c.reduce((e, t) => e + t, 0), g = c.length > 0 ? a / c.length : 0, _ = 0, v = /* @__PURE__ */ new Set();
		for (; _ < h.length && h[_].object.userData?.kind === "receiver";) {
			let e = h[_], t = e.object.parent.uuid;
			if (!v.has(t)) {
				v.add(t);
				let n = lr(e, o, c, r, p, l, u, d);
				if (!m) return n;
				m.push(n);
			}
			_++;
		}
		if (_ >= h.length) return;
		_ > 0 && h.splice(0, _);
		{
			let a = et(h[0], nr, o), _ = a && tr.copy(o).multiplyScalar(-1).angleTo(a);
			p.push({
				object: h[0].object.parent.uuid,
				angle: _,
				distance: h[0].distance,
				faceNormal: a ? [
					a.x,
					a.y,
					a.z
				] : [
					0,
					0,
					0
				],
				faceMaterialIndex: h[0].face.materialIndex,
				faceIndex: h[0].faceIndex,
				point: [
					h[0].point.x,
					h[0].point.y,
					h[0].point.z
				],
				energy: g
			});
			let v = h[0].object.parent;
			v && typeof v.numHits == "number" && (v.numHits += 1);
			let y = a, b = y && ie(o, y, rr), x = h[0].object.parent, S = n.map((e) => x.scatteringFunction(e)), C = c.reduce((e, t) => e + t, 0) || 1, w = 0;
			for (let e = 0; e < n.length; e++) w += S[e] * (c[e] || 0);
			if (w /= C, function(e) {
				return Math.random() < e;
			}(w)) {
				do
					F.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
				while (F.lengthSq() > 1 || F.lengthSq() < 1e-6);
				F.normalize(), b = rr.copy(F).add(y).normalize();
			}
			let T = h[0].distance, E = n.map((e, t) => {
				let n = c[t];
				if (n == null) return 0;
				let i = n * er(x.reflectionFunction(e, _));
				return i *= 10 ** (-r[t] * T / 10);
			}), D = Math.max(...E);
			if (b && y && f < s + 1) {
				if (D < i && D > 0) {
					let e = D / i;
					if (Math.random() > e) {
						let e = E.reduce((e, t) => e + t, 0), t = E.length > 0 ? e / E.length : 0;
						return {
							chain: p,
							chainLength: p.length,
							source: l,
							intersectedReceiver: !1,
							energy: t,
							bandEnergy: [...E]
						};
					}
					for (let t = 0; t < E.length; t++) E[t] /= e;
				}
				if (D > 0) return ur(e, t, n, r, i, ir.copy(h[0].point).addScaledVector(y, it), b, s, E, l, u, d, f + 1, p, m);
			}
		}
		return {
			chain: p,
			chainLength: p.length,
			source: l,
			intersectedReceiver: !1
		};
	}
}
// src/compute/raytracer/ir-scale.ts
function z(e) {
	return typeof e.chainLength == "number" ? Math.max(0, e.chainLength - 1) : e.chain ? Math.max(0, e.chain.length - 1) : 0;
}
function B(e, t = Math.random) {
	return e <= 1 || t() > .5 ? 1 : -1;
}
function V(e) {
	return e > 0 ? 1 / e : 1;
}
function dr(e, t) {
	let n = Array.isArray(e) ? e[0] : e.x, r = Array.isArray(e) ? e[1] : e.y, i = Array.isArray(e) ? e[2] : e.z, a = t.x - n, o = t.y - r, s = t.z - i;
	return Math.sqrt(a * a + o * o + s * s);
}
// src/compute/raytracer/impulse-response.ts
var { floor: H, abs: ei, max: ti } = Math, ni = () => new Worker(new URL(
	/* @vite-ignore */
	"/assets/filter.worker-BqU3-Dw-.js",
	"" + import.meta.url
));
function U(e, t, n, r = 1, i = 20) {
	let a = x(b(e));
	if (n.bandEnergy && n.bandEnergy.length === t.length) {
		for (let e = 0; e < t.length; e++) a[e] *= n.bandEnergy[e];
		let e = b(y(S(a)));
		if (r !== 1) for (let t = 0; t < e.length; t++) e[t] *= r;
		return e;
	}
	n.chain.slice(0, -1).forEach((e) => {
		let n = _.getState().containers[e.object];
		a.forEach((r, i) => {
			let o = ei(n.reflectionFunction(t[i], e.angle));
			a[i] = r * o;
		});
	});
	let o = y(S(a)), s = T(t, i);
	t.forEach((e, t) => o[t] -= s[t] * n.totalLength);
	let c = b(o);
	if (r !== 1) for (let e = 0; e < c.length; e++) c[e] *= r;
	return c;
}
async function ri(e, t, n, r = 100, i, a, o = P.sampleRate, s, c) {
	if (n.length === 0) throw Error("No rays have been traced for this pair");
	let l = n.slice().sort((e, t) => e.time - t.time), u = l[l.length - 1].time + j, d = Array(i.length).fill(r), f = H(o * u) * 2, p = [];
	for (let e = 0; e < i.length; e++) p.push(new Float32Array(f));
	let m = _.getState().containers[t], h = V(c ?? l.length);
	for (let e = 0; e < l.length; e++) {
		let t = B(z(l[e])), n = l[e].time, r = l[e].arrivalDirection || [
			0,
			0,
			1
		], s = m.getGain(r), c = U(d, i, l[e], s, a).map((e) => e * t * h), u = H(n * o);
		for (let e = 0; e < i.length; e++) p[e][u] += c[e];
	}
	if (s && s.energyHistogram && s.energyHistogram.length > 0) {
		let e = M(s.energyHistogram, s.frequencies, s.crossfadeTime, s.histogramBinWidth), { tailSamples: t, tailStartSample: n } = N(e, o), r = H(s.crossfadeDuration * o);
		p = k(p, t, n, r);
		let a = p.reduce((e, t) => ti(e, t.length), 0) * 2;
		for (let e = 0; e < i.length; e++) if (p[e].length < a) {
			let t = new Float32Array(a);
			t.set(p[e]), p[e] = t;
		}
	}
	let g = ni();
	return new Promise((e, t) => {
		g.postMessage({ samples: p }), g.onmessage = (t) => {
			let n = t.data.samples, r = new Float32Array(n[0].length >> 1);
			for (let e = 0; e < n.length; e++) for (let t = 0; t < r.length; t++) r[t] += n[e][t];
			let i = se(r.slice());
			g.terminate(), e({
				signal: r,
				normalizedSignal: i
			});
		}, g.onerror = (e) => {
			g.terminate(), t(e);
		};
	});
}
async function ii(e, t, n, r = 100, i, a, o = P.sampleRate, s, c, l) {
	if (e.length == 0) throw Error("No receivers have been assigned to the raytracer");
	if (t.length == 0) throw Error("No sources have been assigned to the raytracer");
	let u = c ?? e[0];
	if (!n[u] || n[u].length == 0) throw Error("No rays have been traced yet");
	let d = n[u].slice().sort((e, t) => e.time - t.time), f = d[d.length - 1].time + j, p = Array(i.length).fill(r), m = H(o * f) * 2, h = [];
	for (let e = 0; e < i.length; e++) h.push(new Float32Array(m));
	let g = _.getState().containers[u], v = V(l ?? d.length);
	for (let e = 0; e < d.length; e++) {
		let t = B(z(d[e])), n = d[e].time, r = d[e].arrivalDirection || [
			0,
			0,
			1
		], s = g.getGain(r), c = U(p, i, d[e], s, a).map((e) => e * t * v), l = H(n * o);
		for (let e = 0; e < i.length; e++) h[e][l] += c[e];
	}
	if (s && s.energyHistogram && s.energyHistogram.length > 0) {
		let e = M(s.energyHistogram, s.frequencies, s.crossfadeTime, s.histogramBinWidth), { tailSamples: t, tailStartSample: n } = N(e, o), r = H(s.crossfadeDuration * o);
		h = k(h, t, n, r);
		let a = h.reduce((e, t) => ti(e, t.length), 0) * 2;
		for (let e = 0; e < i.length; e++) if (h[e].length < a) {
			let t = new Float32Array(a);
			t.set(h[e]), h[e] = t;
		}
	}
	let y = ni();
	return new Promise((e, t) => {
		y.postMessage({ samples: h }), y.onmessage = (t) => {
			let n = t.data.samples, r = new Float32Array(n[0].length >> 1);
			for (let e = 0; e < n.length; e++) for (let t = 0; t < r.length; t++) r[t] += n[e][t];
			let i = se(r.slice());
			y.terminate(), e({
				signal: r,
				normalizedSignal: i
			});
		}, y.onerror = (e) => {
			y.terminate(), t(e);
		};
	});
}
function ai(e, t) {
	return e.filter((e) => e.chainLength - 1 > t).slice().sort((e, t) => e.time - t.time);
}
function oi(e, t) {
	return e.filter((e) => e.order <= t);
}
// src/compute/raytracer/path-timing.ts
function si(e, t, n = 0) {
	let r = 0, i = 0, a = t > 0 ? t : 343;
	for (let t of e.chain) r += t.distance, i += t.distance / a;
	return r += n, i += n / a, e.totalLength = r, e.time = i, e;
}
function W(e, t, n) {
	let r = n ?? e[0];
	if (!r) throw Error("No receivers have been assigned to the raytracer");
	if (!t[r] || t[r].length === 0) throw Error("No rays have been traced yet");
	return r;
}
// src/compute/raytracer/assignment.ts
function G(e, t) {
	let n = new Set(t);
	return e.filter((e) => n.has(e));
}
function K(e, t) {
	return Object.keys(e).filter((n) => e[n]?.kind === t);
}
// src/compute/raytracer/response-by-intensity.ts
var { abs: ci } = Math;
function q(e, t, n) {
	let r = t.chain.slice(0, -1);
	if (r && r.length > 0) {
		let t = 1;
		for (let i = 0; i < r.length; i++) {
			let a = r[i], o = e.surfaceMap[a.object], s = a.angle || 0;
			t *= ci(o.reflectionFunction(n, s));
		}
		return t;
	}
	return 1;
}
function li(e, t, n, r) {
	let i = [], a = (e, t) => ({
		label: e,
		data: t
	}), o = [];
	if (r) for (let e = 0; e < r.length; e++) o.push(a(r[e].toString(), []));
	let s = Object.keys(e);
	for (let n = 0; n < s.length; n++) {
		i.push({
			id: s[n],
			data: []
		});
		for (let a = 0; a < e[s[n]].length; a++) {
			let c = e[s[n]][a], l;
			r ? (l = r.map((e) => ({
				frequency: e,
				value: q(t, c, e)
			})), r.forEach((e, n) => {
				o[n].data.push([c.time, q(t, c, e)]);
			})) : l = (e) => q(t, c, e), i[i.length - 1].data.push({
				time: c.time,
				energy: l
			});
		}
		i[i.length - 1].data = i[i.length - 1].data.sort((e, t) => e.time - t.time);
	}
	for (let e = 0; e < o.length; e++) o[e].data = o[e].data.sort((e, t) => e[0] - t[0]), o[e].x = o[e].data.map((e) => e[0]), o[e].y = o[e].data.map((e) => e[1]);
	return [i, o];
}
function ui(e, t, n, r, i, a) {
	let o = e, s = E(i), c = T(r, i), l = {};
	for (let e in o) {
		l[e] = {};
		let t = _.getState().containers[e];
		for (let n in o[e]) {
			l[e][n] = {
				freqs: r,
				response: []
			};
			for (let i = 0; i < o[e][n].length; i++) {
				let a = 0, u = [], d = o[e][n][i].initialPhi, f = o[e][n][i].initialTheta, p = _.getState().containers[n].directivityHandler;
				for (let e = 0; e < r.length; e++) u[e] = x(p.getPressureAtPosition(0, r[e], d, f));
				let m = o[e][n][i].arrivalDirection || [
					0,
					0,
					1
				], h = t.getGain(m), g = h * h;
				if (g !== 1) for (let e = 0; e < r.length; e++) u[e] *= g;
				for (let t = 0; t < o[e][n][i].chain.length; t++) {
					let { angle: l, distance: d } = o[e][n][i].chain[t];
					a += d / s;
					let f = o[e][n][i].chain[t].object, p = _.getState().containers[f] || null;
					for (let e = 0; e < r.length; e++) {
						let t = r[e], n = 1;
						p && p.kind === "surface" && (n = p.reflectionFunction(t, l)), u[e] = x(b(y(S(u[e] * n)) - c[e] * d));
					}
				}
				let v = y(S(u));
				l[e][n].response.push({
					time: a,
					level: v,
					bounces: o[e][n][i].chain.length
				});
			}
			l[e][n].response.sort((e, t) => e.time - t.time);
		}
	}
	return O(l, a);
}
// src/compute/raytracer/serialization.ts
var di = -2;
function ea(e) {
	let t = (e) => String.fromCharCode(...e), n = (e) => {
		let n = 0;
		return {
			object: t(e.slice(n, n += 36)),
			angle: e[n++],
			distance: e[n++],
			energy: e[n++],
			faceIndex: e[n++],
			faceMaterialIndex: e[n++],
			faceNormal: [
				e[n++],
				e[n++],
				e[n++]
			],
			point: [
				e[n++],
				e[n++],
				e[n]
			]
		};
	}, r = (e) => {
		let r = [], i = 0;
		for (; i < e.length;) {
			let a = t(e.slice(i, i += 36)), o = e[i++], s = e[i++], c = !!e[i++], l = e[i++], u = [];
			for (let t = 0; t < o; t++) u.push(n(e.slice(i, i += 47)));
			r.push({
				source: a,
				chainLength: o,
				time: s,
				intersectedReceiver: c,
				energy: l,
				chain: u
			});
		}
		return r;
	}, i = 0, a = {};
	for (; i < e.length;) {
		let n = t(e.slice(i, i += 36)), o = e[i++];
		a[n] = r(e.slice(i, i += o));
	}
	return a;
}
function ta(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of Object.keys(e)) {
		t.add(n);
		for (let r of e[n]) {
			t.add(r.source);
			for (let e of r.chain) t.add(e.object);
		}
	}
	let n = Array.from(t), r = /* @__PURE__ */ new Map();
	for (let e = 0; e < n.length; e++) r.set(n[e], e);
	let i = 2 + n.length * 36, a = 0;
	for (let t of Object.keys(e)) {
		a += 2;
		for (let n of e[t]) a += 5, a += n.chain.length * 12;
	}
	let o = new Float32Array(i + a), s = 0;
	o[s++] = di, o[s++] = n.length;
	for (let e of n) for (let t = 0; t < 36; t++) o[s++] = e.charCodeAt(t);
	for (let t of Object.keys(e)) {
		o[s++] = r.get(t);
		let n = 0;
		for (let r of e[t]) n += 5 + r.chain.length * 12;
		o[s++] = n;
		for (let n of e[t]) {
			o[s++] = r.get(n.source), o[s++] = n.chain.length, o[s++] = n.time, o[s++] = Number(n.intersectedReceiver), o[s++] = n.energy;
			for (let e of n.chain) o[s++] = r.get(e.object), o[s++] = e.angle, o[s++] = e.distance, o[s++] = e.energy, o[s++] = e.faceIndex, o[s++] = e.faceMaterialIndex, o[s++] = e.faceNormal[0], o[s++] = e.faceNormal[1], o[s++] = e.faceNormal[2], o[s++] = e.point[0], o[s++] = e.point[1], o[s++] = e.point[2];
		}
	}
	return o;
}
function na(e) {
	let t = 0;
	t++;
	let n = e[t++];
	if (!Number.isFinite(n) || n < 0 || n !== (n | 0)) throw Error("Invalid V2 buffer: bad numUUIDs");
	if (t + n * 36 > e.length) throw Error("Invalid V2 buffer: UUID table exceeds buffer length");
	let r = [];
	for (let i = 0; i < n; i++) {
		let n = [];
		for (let r = 0; r < 36; r++) n.push(e[t++]);
		r.push(String.fromCharCode(...n));
	}
	let i = {};
	for (; t < e.length;) {
		let n = e[t++];
		if (n < 0 || n >= r.length) throw Error("Invalid V2 buffer: receiver index out of range");
		let a = r[n], o = e[t++];
		if (!Number.isFinite(o) || o < 0) throw Error("Invalid V2 buffer: bad pathBufLen");
		let s = Math.min(t + o, e.length), c = [];
		for (; t < s;) {
			let n = r[e[t++]], i = e[t++], a = e[t++], o = !!e[t++], s = e[t++], l = [];
			for (let n = 0; n < i; n++) {
				let n = r[e[t++]], i = e[t++], a = e[t++], o = e[t++], s = e[t++], c = e[t++], u = [
					e[t++],
					e[t++],
					e[t++]
				], d = [
					e[t++],
					e[t++],
					e[t++]
				];
				l.push({
					object: n,
					angle: i,
					distance: a,
					energy: o,
					faceIndex: s,
					faceMaterialIndex: c,
					faceNormal: u,
					point: d
				});
			}
			c.push({
				source: n,
				chainLength: i,
				time: a,
				intersectedReceiver: o,
				energy: s,
				chain: l
			});
		}
		i[a] = c;
	}
	return i;
}
function ra(e) {
	return ta(e);
}
function ia(e) {
	return e.length === 0 ? {} : e[0] === di ? na(e) : ea(e);
}
// src/compute/raytracer/export-playback.ts
var aa = /* @__PURE__ */ c(p()), { floor: oa } = Math, sa = "RAYTRACER_SET_PROPERTY";
function ca(e, t, n, r, i, a = 100, o = st(125, 8e3), s = 44100) {
	if (t.length === 0) throw Error("No receivers have been assigned to the raytracer");
	if (n.length === 0) throw Error("No sources have been assigned to the raytracer");
	if (e[t[0]].length === 0) throw Error("No rays have been traced yet");
	let c = e[t[0]].sort((e, t) => e.time - t.time), l = c[c.length - 1].time + j, u = Array(o.length).fill(a), d = oa(s * l), f = [];
	for (let e = 0; e < o.length; e++) f.push(new Float32Array(d));
	let p = _.getState().containers[t[0]], m = V(c.length);
	for (let e = 0; e < c.length; e++) {
		let t = B(z(c[e])), n = c[e].time, i = c[e].arrivalDirection || [
			0,
			0,
			1
		], a = p.getGain(i), l = r(u, o, c[e], a).map((e) => e * t * m), d = oa(n * s);
		for (let e = 0; e < o.length; e++) f[e][d] += l[e];
	}
	for (let e = 0; e < o.length; e++) {
		let t = ct([f[e]], {
			sampleRate: s,
			bitDepth: 32
		});
		aa.default.saveAs(t, `${o[e]}_${i}.wav`);
	}
}
async function la(e, t, n) {
	return dt(e, t, n, sa);
}
async function ua(e, t, n, r) {
	return nn(e, t, n, r);
}
async function da(e, t, n, r = 1, i) {
	return rn(e, t, n, r, i);
}
async function eo(e, t, n) {
	return en(e, t, n, sa);
}
async function to(e, t, n) {
	return tn(e, t, n);
}
// src/compute/raytracer/convergence.ts
function no(e) {
	return {
		convergenceMetrics: {
			totalRays: 0,
			validRays: 0,
			estimatedT30: Array(e).fill(0),
			t30Mean: Array(e).fill(0),
			t30M2: Array(e).fill(0),
			t30Count: 0,
			convergenceRatio: 1e400
		},
		energyHistogram: {},
		lastConvergenceCheck: Date.now()
	};
}
function ro(e, t, n, r, i, a, o, c, l) {
	e.totalRays = i, e.validRays = a;
	let u = Object.keys(t), d;
	if (u.length === 0) return;
	if (r.length > 0) for (let e of r) {
		let n = t[e];
		if (n && n.length > 0) {
			d = e;
			break;
		}
	}
	if (!d) {
		let e = u.slice().sort();
		for (let n of e) {
			let e = t[n];
			if (e && e.length > 0) {
				d = n;
				break;
			}
		}
	}
	if (!d) return;
	let f = t[d];
	if (!f || f.length === 0) return;
	let p = n.length, m = Array(p).fill(0);
	for (let e = 0; e < p; e++) {
		let t = f[e], n = 0;
		for (let e = c - 1; e >= 0; e--) if (t[e] > 0) {
			n = e;
			break;
		}
		if (n < 2) {
			m[e] = 0;
			continue;
		}
		let r = new Float32Array(n + 1);
		r[n] = t[n];
		for (let e = n - 1; e >= 0; e--) r[e] = r[e + 1] + t[e];
		let i = r[0];
		if (i <= 0) {
			m[e] = 0;
			continue;
		}
		let a = i * 10 ** -.5, s = i * 10 ** -3.5, l = -1, u = -1;
		for (let e = 0; e <= n; e++) l < 0 && r[e] <= a && (l = e), u < 0 && r[e] <= s && (u = e);
		if (l >= 0 && u > l) {
			let t = [], n = [];
			for (let e = l; e <= u; e++) {
				let a = r[e];
				a > 0 && (t.push(e * o), n.push(10 * Math.log10(a / i)));
			}
			if (t.length >= 2) {
				let r = te(t, n).m;
				m[e] = r < 0 ? 60 / -r : 0;
			}
		}
	}
	e.estimatedT30 = m, e.t30Count += 1;
	let h = e.t30Count, g = 0, _ = 0;
	for (let t = 0; t < p; t++) {
		let n = m[t], r = e.t30Mean[t], i = r + (n - r) / h, a = e.t30M2[t] + (n - r) * (n - i);
		if (e.t30Mean[t] = i, e.t30M2[t] = a, h >= 2 && i > 0) {
			let e = a / (h - 1), t = Math.sqrt(e) / i;
			t > g && (g = t), _++;
		}
	}
	e.convergenceRatio = _ > 0 ? g : 1e400, s("RAYTRACER_SET_PROPERTY", {
		uuid: l,
		property: "convergenceMetrics",
		value: { ...e }
	});
}
function io(e, t, n, r, i, a, o) {
	if (!e[t]) {
		e[t] = [];
		for (let n = 0; n < r.length; n++) e[t].push(new Float32Array(o));
	}
	let s = 0;
	for (let e = 0; e < n.chain.length; e++) s += n.chain[e].distance;
	s /= i;
	let c = Math.floor(s / a);
	if (c >= 0 && c < o && n.bandEnergy) for (let i = 0; i < r.length; i++) e[t][i][c] += n.bandEnergy[i] || 0;
}
// src/compute/raytracer/gpu/gpu-bvh.ts
function ao(e, n, r) {
	let i = e.allSurfaces, a = _.getState().containers, o = [], s = [], c = [], l = [];
	for (let e = 0; e < i.length; e++) {
		let n = i[e];
		o.push(n.uuid);
		let r = n.mesh, a = r.geometry, u = a.getAttribute("position"), d = a.getIndex();
		r.updateMatrixWorld(!0);
		let f = r.matrixWorld;
		if (d) for (let n = 0; n < d.count; n += 3) {
			for (let e = 0; e < 3; e++) {
				let r = d.getX(n + e), i = new t.Vector3(u.getX(r), u.getY(r), u.getZ(r)).applyMatrix4(f);
				s.push(i.x, i.y, i.z);
			}
			let r = s.length - 9, i = lo(s[r], s[r + 1], s[r + 2], s[r + 3], s[r + 4], s[r + 5], s[r + 6], s[r + 7], s[r + 8]);
			c.push(i[0], i[1], i[2]), l.push(e);
		}
		else for (let n = 0; n < u.count; n += 3) {
			for (let e = 0; e < 3; e++) {
				let r = new t.Vector3(u.getX(n + e), u.getY(n + e), u.getZ(n + e)).applyMatrix4(f);
				s.push(r.x, r.y, r.z);
			}
			let r = s.length - 9, i = lo(s[r], s[r + 1], s[r + 2], s[r + 3], s[r + 4], s[r + 5], s[r + 6], s[r + 7], s[r + 8]);
			c.push(i[0], i[1], i[2]), l.push(e);
		}
	}
	let u = l.length, d = new Float32Array(s), f = new Float32Array(c), p = new Uint32Array(l), m = new Float32Array(u * 3);
	for (let e = 0; e < u; e++) {
		let t = e * 9;
		m[e * 3] = (d[t] + d[t + 3] + d[t + 6]) / 3, m[e * 3 + 1] = (d[t + 1] + d[t + 4] + d[t + 7]) / 3, m[e * 3 + 2] = (d[t + 2] + d[t + 5] + d[t + 8]) / 3;
	}
	let h = new Uint32Array(u);
	for (let e = 0; e < u; e++) h[e] = e;
	let g = J(d, m, h, 0, u, 0), v = new Float32Array(u * 9), y = new Float32Array(u * 3), b = new Uint32Array(u);
	for (let e = 0; e < u; e++) {
		let t = h[e];
		v.set(d.subarray(t * 9, t * 9 + 9), e * 9), y.set(f.subarray(t * 3, t * 3 + 3), e * 3), b[e] = p[t];
	}
	let { nodeArray: x, nodeCount: S } = co(g), C = r.length, w = new Float32Array(i.length * C * 2);
	for (let e = 0; e < i.length; e++) {
		let t = i[e];
		for (let n = 0; n < C; n++) {
			let i = (e * C + n) * 2;
			w[i] = t.absorptionFunction(r[n]), w[i + 1] = t.scatteringFunction(r[n]);
		}
	}
	let T = [], E = [];
	for (let e of n) {
		let t = a[e];
		if (t) {
			T.push(e);
			let n = t.scale, r = Math.max(Math.abs(n.x), Math.abs(n.y), Math.abs(n.z));
			E.push(t.position.x, t.position.y, t.position.z, .1 * r);
		}
	}
	return {
		bvhNodes: x,
		triangleVertices: v,
		triangleSurfaceIndex: b,
		triangleNormals: y,
		surfaceAcousticData: w,
		receiverSpheres: new Float32Array(E),
		triangleCount: u,
		nodeCount: S,
		surfaceCount: i.length,
		receiverCount: T.length,
		surfaceUuidMap: o,
		receiverUuidMap: T
	};
}
var oo = 8, so = 64;
function J(e, t, n, r, i, a) {
	let o = 1e400, s = 1e400, c = 1e400, l = -1e400, u = -1e400, d = -1e400;
	for (let t = r; t < i; t++) {
		let r = n[t];
		for (let t = 0; t < 3; t++) {
			let n = r * 9 + t * 3, i = e[n], a = e[n + 1], f = e[n + 2];
			i < o && (o = i), i > l && (l = i), a < s && (s = a), a > u && (u = a), f < c && (c = f), f > d && (d = f);
		}
	}
	let f = i - r;
	if (f <= oo || a >= so) return {
		boundsMin: [
			o,
			s,
			c
		],
		boundsMax: [
			l,
			u,
			d
		],
		left: null,
		right: null,
		triStart: r,
		triCount: f
	};
	let p = l - o, m = u - s, h = d - c, g = p >= m && p >= h ? 0 : m >= h ? 1 : 2, _ = 1e400, v = -1e400;
	for (let e = r; e < i; e++) {
		let r = t[n[e] * 3 + g];
		r < _ && (_ = r), r > v && (v = r);
	}
	let y = (_ + v) * .5, b = r;
	for (let e = r; e < i; e++) if (t[n[e] * 3 + g] < y) {
		let t = n[b];
		n[b] = n[e], n[e] = t, b++;
	}
	(b === r || b === i) && (b = r + i >> 1);
	let x = J(e, t, n, r, b, a + 1), S = J(e, t, n, b, i, a + 1);
	return {
		boundsMin: [
			o,
			s,
			c
		],
		boundsMax: [
			l,
			u,
			d
		],
		left: x,
		right: S,
		triStart: -1,
		triCount: -1
	};
}
function co(e) {
	let t = 0, n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		t++, e.left && n.push(e.left), e.right && n.push(e.right);
	}
	let r = new Float32Array(t * 8), i = 0;
	function a(e) {
		let t = i++, n = t * 8;
		r[n] = e.boundsMin[0], r[n + 1] = e.boundsMin[1], r[n + 2] = e.boundsMin[2], r[n + 4] = e.boundsMax[0], r[n + 5] = e.boundsMax[1], r[n + 6] = e.boundsMax[2];
		let o = new Uint32Array(r.buffer);
		if (e.left && e.right) {
			let t = a(e.left), r = a(e.right);
			o[n + 3] = t, o[n + 7] = r;
		} else o[n + 3] = e.triStart, o[n + 7] = (e.triCount | 0x80000000) >>> 0;
		return t;
	}
	return a(e), {
		nodeArray: r,
		nodeCount: t
	};
}
function lo(e, t, n, r, i, a, o, s, c) {
	let l = r - e, u = i - t, d = a - n, f = o - e, p = s - t, m = c - n, h = u * m - d * p, g = d * f - l * m, _ = l * p - u * f, v = Math.sqrt(h * h + g * g + _ * _);
	return v > 1e-10 && (h /= v, g /= v, _ /= v), [
		h,
		g,
		_
	];
}
// src/compute/raytracer/gpu/ray-trace.wgsl?raw
var uo = "// ─── GPU Ray Tracer Compute Shader ───────────────────────────────────\n// Traces one ray per thread through all bounces using an iterative BVH\n// traversal and Moller–Trumbore ray-triangle intersection.\n//\n// Mirrors the CPU implementation in ray-core.ts.\n\n// Constants\nconst MAX_BOUNCES: u32 = 64u;\n// Chain slots per ray: wall bounces and receiver crossings share them since\n// rays pass through receivers (#242), so twice the bounces. A ray whose chain\n// fills stops, so no recorded chain ever skips a hop.\nconst CHAIN_SLOTS: u32 = 128u;\nconst MAX_BANDS: u32 = 7u;\nconst BVH_STACK_SIZE: u32 = 64u;\nconst SELF_INTERSECTION_OFFSET: f32 = 0.01;\nconst PI: f32 = 3.14159265358979;\nconst EPSILON: f32 = 1e-6;\n\n// ─── Structures ──────────────────────────────────────────────────────\n\nstruct Params {\n  numRays: u32,\n  maxBounces: u32,\n  numBands: u32,\n  numReceivers: u32,\n  numTriangles: u32,\n  numNodes: u32,\n  numSurfaces: u32,\n  batchSeed: u32,\n  rrThreshold: f32,\n  _pad0: f32,\n  _pad1: f32,\n  _pad2: f32,\n  // Per-band air attenuation in dB/m (up to MAX_BANDS), packed into vec4s\n  // to satisfy uniform buffer layout rules (array<f32> has 16-byte stride).\n  // airAttPacked[0] = (band0, band1, band2, band3)\n  // airAttPacked[1] = (band4, band5, band6, unused)\n  airAttPacked: array<vec4<f32>, 2>,\n}\n\nfn getAirAtt(band: u32) -> f32 {\n  return params.airAttPacked[band / 4u][band % 4u];\n}\n\n// Per-bounce output written to the chain buffer\nstruct ChainEntry {\n  px: f32, py: f32, pz: f32,\n  distance: f32,\n  surfaceIndex: u32,\n  _pad0: u32,\n  angle: f32,\n  energy: f32,\n  bandEnergy: array<f32, 7>,\n  _pad1: f32,\n}\n\n// Per-ray output\nstruct RayOutput {\n  chainLength: u32,\n  intersectedReceiver: u32, // 0 or 1\n  receiverIndex: u32,\n  arrivalDirX: f32,\n  arrivalDirY: f32,\n  arrivalDirZ: f32,\n  _pad0: f32,\n  _pad1: f32,\n  finalBandEnergy: array<f32, 7>,\n  _pad2: f32,\n}\n\n// Per-ray input\nstruct RayInput {\n  ox: f32, oy: f32, oz: f32,\n  dx: f32, dy: f32, dz: f32,\n  initialPhi: f32,\n  initialTheta: f32,\n  bandEnergy: array<f32, 7>,\n  _pad: f32,\n}\n\n// ─── Bindings ────────────────────────────────────────────────────────\n\n@group(0) @binding(0) var<uniform> params: Params;\n@group(0) @binding(1) var<storage, read> bvhNodes: array<f32>;\n@group(0) @binding(2) var<storage, read> triVerts: array<f32>;\n@group(0) @binding(3) var<storage, read> triSurfIndex: array<u32>;\n@group(0) @binding(4) var<storage, read> triNormals: array<f32>;\n@group(0) @binding(5) var<storage, read> surfAcoustic: array<f32>;\n@group(0) @binding(6) var<storage, read> receiverSpheres: array<f32>;\n@group(0) @binding(7) var<storage, read> rayInputs: array<RayInput>;\n@group(0) @binding(8) var<storage, read_write> rayOutputs: array<RayOutput>;\n@group(0) @binding(9) var<storage, read_write> chainBuffer: array<ChainEntry>;\n\n// ─── RNG (PCG hash) ─────────────────────────────────────────────────\n\nfn pcg_hash(input: u32) -> u32 {\n  var state = input * 747796405u + 2891336453u;\n  var word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;\n  return (word >> 22u) ^ word;\n}\n\nfn rand(seed: ptr<function, u32>) -> f32 {\n  *seed = pcg_hash(*seed);\n  return f32(*seed) / 4294967295.0;\n}\n\n// ─── Vector helpers ─────────────────────────────────────────────────\n\nfn dot3(ax: f32, ay: f32, az: f32, bx: f32, by: f32, bz: f32) -> f32 {\n  return ax * bx + ay * by + az * bz;\n}\n\nfn length3(x: f32, y: f32, z: f32) -> f32 {\n  return sqrt(x * x + y * y + z * z);\n}\n\nfn normalize3(x: f32, y: f32, z: f32) -> vec3<f32> {\n  let len = length3(x, y, z);\n  if (len < EPSILON) { return vec3<f32>(0.0, 1.0, 0.0); }\n  return vec3<f32>(x / len, y / len, z / len);\n}\n\n// ─── Ray-AABB slab test ─────────────────────────────────────────────\n\nfn rayAabbIntersect(\n  ox: f32, oy: f32, oz: f32,\n  invDx: f32, invDy: f32, invDz: f32,\n  bminX: f32, bminY: f32, bminZ: f32,\n  bmaxX: f32, bmaxY: f32, bmaxZ: f32,\n  tMax: f32,\n) -> bool {\n  var t1 = (bminX - ox) * invDx;\n  var t2 = (bmaxX - ox) * invDx;\n  var tNear = min(t1, t2);\n  var tFar = max(t1, t2);\n\n  t1 = (bminY - oy) * invDy;\n  t2 = (bmaxY - oy) * invDy;\n  tNear = max(tNear, min(t1, t2));\n  tFar = min(tFar, max(t1, t2));\n\n  t1 = (bminZ - oz) * invDz;\n  t2 = (bmaxZ - oz) * invDz;\n  tNear = max(tNear, min(t1, t2));\n  tFar = min(tFar, max(t1, t2));\n\n  return tNear <= tFar && tFar >= 0.0 && tNear < tMax;\n}\n\n// ─── Moller–Trumbore ray-triangle intersection ──────────────────────\n\nfn rayTriIntersect(\n  ox: f32, oy: f32, oz: f32,\n  dx: f32, dy: f32, dz: f32,\n  triIdx: u32,\n) -> vec2<f32> {\n  // Returns (t, 0) on hit, (-1, 0) on miss\n  let b = triIdx * 9u;\n  let v0x = triVerts[b]; let v0y = triVerts[b + 1u]; let v0z = triVerts[b + 2u];\n  let v1x = triVerts[b + 3u]; let v1y = triVerts[b + 4u]; let v1z = triVerts[b + 5u];\n  let v2x = triVerts[b + 6u]; let v2y = triVerts[b + 7u]; let v2z = triVerts[b + 8u];\n\n  let e1x = v1x - v0x; let e1y = v1y - v0y; let e1z = v1z - v0z;\n  let e2x = v2x - v0x; let e2y = v2y - v0y; let e2z = v2z - v0z;\n\n  // h = cross(d, e2)\n  let hx = dy * e2z - dz * e2y;\n  let hy = dz * e2x - dx * e2z;\n  let hz = dx * e2y - dy * e2x;\n\n  let a = e1x * hx + e1y * hy + e1z * hz;\n  if (abs(a) < EPSILON) { return vec2<f32>(-1.0, 0.0); }\n\n  let f_inv = 1.0 / a;\n  let sx = ox - v0x; let sy = oy - v0y; let sz = oz - v0z;\n  let u = f_inv * (sx * hx + sy * hy + sz * hz);\n  if (u < 0.0 || u > 1.0) { return vec2<f32>(-1.0, 0.0); }\n\n  // q = cross(s, e1)\n  let qx = sy * e1z - sz * e1y;\n  let qy = sz * e1x - sx * e1z;\n  let qz = sx * e1y - sy * e1x;\n  let v = f_inv * (dx * qx + dy * qy + dz * qz);\n  if (v < 0.0 || u + v > 1.0) { return vec2<f32>(-1.0, 0.0); }\n\n  let t = f_inv * (e2x * qx + e2y * qy + e2z * qz);\n  if (t < EPSILON) { return vec2<f32>(-1.0, 0.0); }\n\n  return vec2<f32>(t, 0.0);\n}\n\n// ─── Ray-sphere intersection ────────────────────────────────────────\n\nfn raySphereIntersect(\n  ox: f32, oy: f32, oz: f32,\n  dx: f32, dy: f32, dz: f32,\n  cx: f32, cy: f32, cz: f32,\n  r: f32,\n) -> f32 {\n  let lx = cx - ox; let ly = cy - oy; let lz = cz - oz;\n  let tca = lx * dx + ly * dy + lz * dz;\n  let d2 = lx * lx + ly * ly + lz * lz - tca * tca;\n  let r2 = r * r;\n  if (d2 > r2) { return -1.0; }\n  let thc = sqrt(r2 - d2);\n  var t0 = tca - thc;\n  let t1 = tca + thc;\n  if (t0 < EPSILON) { t0 = t1; }\n  if (t0 < EPSILON) { return -1.0; }\n  return t0;\n}\n\n// ─── BVH traversal — find closest triangle hit ─────────────────────\n\nstruct HitResult {\n  t: f32,\n  triIdx: u32,\n  hit: bool,\n}\n\nfn traceClosest(\n  ox: f32, oy: f32, oz: f32,\n  dx: f32, dy: f32, dz: f32,\n) -> HitResult {\n  var result: HitResult;\n  result.t = 1e30;\n  result.triIdx = 0u;\n  result.hit = false;\n\n  let invDx = select(1e30, 1.0 / dx, abs(dx) > EPSILON);\n  let invDy = select(1e30, 1.0 / dy, abs(dy) > EPSILON);\n  let invDz = select(1e30, 1.0 / dz, abs(dz) > EPSILON);\n\n  var stack: array<u32, 64>;\n  var stackPtr: u32 = 0u;\n  stack[0] = 0u; // root node index\n  stackPtr = 1u;\n\n  while (stackPtr > 0u) {\n    stackPtr -= 1u;\n    let nodeIdx = stack[stackPtr];\n    let off = nodeIdx * 8u;\n\n    let bminX = bvhNodes[off];\n    let bminY = bvhNodes[off + 1u];\n    let bminZ = bvhNodes[off + 2u];\n    let bmaxX = bvhNodes[off + 4u];\n    let bmaxY = bvhNodes[off + 5u];\n    let bmaxZ = bvhNodes[off + 6u];\n\n    if (!rayAabbIntersect(ox, oy, oz, invDx, invDy, invDz, bminX, bminY, bminZ, bmaxX, bmaxY, bmaxZ, result.t)) {\n      continue;\n    }\n\n    // Read data1 as u32 to check leaf flag\n    let data1Bits = bitcast<u32>(bvhNodes[off + 7u]);\n    let isLeaf = (data1Bits & 0x80000000u) != 0u;\n\n    if (isLeaf) {\n      let triStart = bitcast<u32>(bvhNodes[off + 3u]);\n      let triCount = data1Bits & 0x7FFFFFFFu;\n      for (var i = 0u; i < triCount; i++) {\n        let tri = triStart + i;\n        let res = rayTriIntersect(ox, oy, oz, dx, dy, dz, tri);\n        if (res.x > 0.0 && res.x < result.t) {\n          result.t = res.x;\n          result.triIdx = tri;\n          result.hit = true;\n        }\n      }\n    } else {\n      let leftIdx = bitcast<u32>(bvhNodes[off + 3u]);\n      let rightIdx = data1Bits;\n      if (stackPtr < BVH_STACK_SIZE) {\n        stack[stackPtr] = leftIdx;\n        stackPtr += 1u;\n      }\n      if (stackPtr < BVH_STACK_SIZE) {\n        stack[stackPtr] = rightIdx;\n        stackPtr += 1u;\n      }\n    }\n  }\n\n  return result;\n}\n\n// ─── Reflection coefficient (matches CPU reflection-coefficient.ts) ──\n\n// Impedance branch: xi = (1 + r)/(1 - r) >= 1, so a rigid surface (alpha = 0)\n// is rigid rather than pressure-release. See issue #200. Written without ever\n// forming xi, by multiplying through by (1 - r): in f32 the xi form is `inf`\n// at alpha = 0 and `(inf - 1)/(inf + 1)` is NaN at every angle, not only at\n// grazing.\nfn reflectionCoefficient(alpha: f32, theta: f32) -> f32 {\n  let r = sqrt(max(1.0 - min(alpha, 1.0), 0.0));\n  let cosTheta = abs(cos(theta));\n  let numerator = (1.0 + r) * cosTheta - (1.0 - r);\n  let denominator = (1.0 + r) * cosTheta + (1.0 - r);\n  // Reachable only at alpha = 0 exactly at grazing; the limit there is +1.\n  // An `if` rather than `select`, which evaluates both arms: `select` would\n  // compute 0.0/0.0 on that path and then throw the NaN away, so the CPU and\n  // GPU would agree on the value while differing in control flow. Same shape\n  // as the CPU ternary keeps the two genuinely in lockstep.\n  if (denominator == 0.0) {\n    return 1.0;\n  }\n  let R = numerator / denominator;\n  return R * R;\n}\n\n// ─── Main compute entry point ───────────────────────────────────────\n\n@compute @workgroup_size(64)\nfn main(@builtin(global_invocation_id) gid: vec3<u32>) {\n  let rayIdx = gid.x;\n  if (rayIdx >= params.numRays) { return; }\n\n  let inp = rayInputs[rayIdx];\n  let numBands = min(params.numBands, MAX_BANDS);\n  let maxBounces = min(params.maxBounces, MAX_BOUNCES);\n\n  var rngSeed: u32 = pcg_hash(rayIdx * 747796405u + params.batchSeed);\n\n  // Current ray state\n  var ox = inp.ox; var oy = inp.oy; var oz = inp.oz;\n  var dx = inp.dx; var dy = inp.dy; var dz = inp.dz;\n  var d = normalize3(dx, dy, dz);\n  dx = d.x; dy = d.y; dz = d.z;\n\n  var bandEnergy: array<f32, 7>;\n  for (var b = 0u; b < numBands; b++) {\n    bandEnergy[b] = inp.bandEnergy[b];\n  }\n\n  // Output\n  let chainBase = rayIdx * CHAIN_SLOTS;\n  var chainLen: u32 = 0u;\n  var hitReceiver: u32 = 0u;\n  var receiverIdx: u32 = 0u;\n  var arrivalDir = vec3<f32>(0.0, 0.0, 0.0);\n\n  for (var bounce = 0u; bounce < maxBounces; bounce++) {\n    // BVH closest triangle hit\n    let triHit = traceClosest(ox, oy, oz, dx, dy, dz);\n    let segmentEnd = select(1e30, triHit.t, triHit.hit);\n\n    // Rays pass through receivers (#234, #242). Every receiver sphere this\n    // segment crosses before its wall is recorded as a chain entry, nearest\n    // first, with the energy that reaches it; the ray itself carries on\n    // unchanged. The host turns each such entry into an arrival.\n    var lastT: f32 = 0.0;\n    for (var k = 0u; k < params.numReceivers; k++) {\n      var nextT: f32 = segmentEnd;\n      var nextIdx: u32 = 0u;\n      var found = false;\n      for (var ri = 0u; ri < params.numReceivers; ri++) {\n        let rb = ri * 4u;\n        let t = raySphereIntersect(\n          ox, oy, oz, dx, dy, dz,\n          receiverSpheres[rb], receiverSpheres[rb + 1u], receiverSpheres[rb + 2u], receiverSpheres[rb + 3u],\n        );\n        if (t > lastT && t < nextT) {\n          nextT = t;\n          nextIdx = ri;\n          found = true;\n        }\n      }\n      if (!found) { break; }\n      lastT = nextT;\n\n      if (chainLen < CHAIN_SLOTS) {\n        let ci = chainBase + chainLen;\n        chainBuffer[ci].px = ox + dx * nextT;\n        chainBuffer[ci].py = oy + dy * nextT;\n        chainBuffer[ci].pz = oz + dz * nextT;\n        chainBuffer[ci].distance = nextT;\n        // Receiver index encoded as surface index + numSurfaces offset\n        chainBuffer[ci].surfaceIndex = params.numSurfaces + nextIdx;\n        chainBuffer[ci].angle = 0.0;\n        // Air absorption over the segment so far, without touching the\n        // ray's own energy, which the wall's reflection takes from here.\n        var totalE: f32 = 0.0;\n        for (var b = 0u; b < numBands; b++) {\n          let e = bandEnergy[b] * pow(10.0, -getAirAtt(b) * nextT / 10.0);\n          chainBuffer[ci].bandEnergy[b] = e;\n          totalE += e;\n        }\n        chainBuffer[ci].energy = totalE / f32(numBands);\n        chainLen += 1u;\n      }\n\n      if (hitReceiver == 0u) {\n        hitReceiver = 1u;\n        receiverIdx = nextIdx;\n        arrivalDir = normalize3(-dx, -dy, -dz);\n      }\n    }\n\n    // No surface hit — ray escapes (after any receivers it crossed)\n    if (!triHit.hit) { break; }\n\n    // A full chain ends the ray rather than recording hops with gaps.\n    if (chainLen >= CHAIN_SLOTS) { break; }\n\n    // Surface hit\n    let hitT = triHit.t;\n    let hitTri = triHit.triIdx;\n    let surfIdx = triSurfIndex[hitTri];\n\n    // Hit point\n    let hx = ox + dx * hitT;\n    let hy = oy + dy * hitT;\n    let hz = oz + dz * hitT;\n\n    // Face normal\n    let nb = hitTri * 3u;\n    let nx = triNormals[nb];\n    let ny = triNormals[nb + 1u];\n    let nz = triNormals[nb + 2u];\n\n    // Incidence angle\n    let negDdotN = -(dx * nx + dy * ny + dz * nz);\n    let angle = acos(clamp(abs(negDdotN), 0.0, 1.0));\n\n    // Mean energy before reflection (for chain output)\n    var totalEBefore: f32 = 0.0;\n    for (var b = 0u; b < numBands; b++) { totalEBefore += bandEnergy[b]; }\n    let meanEBefore = totalEBefore / f32(numBands);\n\n    // Record chain entry (room is guaranteed by the check above)\n    {\n      let ci = chainBase + chainLen;\n      chainBuffer[ci].px = hx;\n      chainBuffer[ci].py = hy;\n      chainBuffer[ci].pz = hz;\n      chainBuffer[ci].distance = hitT;\n      chainBuffer[ci].surfaceIndex = surfIdx;\n      chainBuffer[ci].angle = angle;\n      chainBuffer[ci].energy = meanEBefore;\n      for (var b = 0u; b < numBands; b++) {\n        chainBuffer[ci].bandEnergy[b] = bandEnergy[b];\n      }\n      chainLen += 1u;\n    }\n\n    // Apply per-band reflection loss and air absorption\n    var broadbandScatter: f32 = 0.0;\n    var totalEForScatter: f32 = 0.0;\n\n    for (var b = 0u; b < numBands; b++) {\n      let acousticOffset = (surfIdx * params.numBands + b) * 2u;\n      let alpha = surfAcoustic[acousticOffset];\n      let scatter = surfAcoustic[acousticOffset + 1u];\n\n      // `reflectionCoefficient` returns R-squared, an energy ratio already in\n      // [0, 1], so `abs` was a no-op. Named and used as energy here so that a\n      // later reader cannot mistake it for the signed pressure R that\n      // `pressureReflectionCoefficient` returns and square it a second time.\n      let energyR = reflectionCoefficient(alpha, angle);\n      bandEnergy[b] *= energyR;\n      bandEnergy[b] *= pow(10.0, -getAirAtt(b) * hitT / 10.0);\n\n      broadbandScatter += scatter * bandEnergy[b];\n      totalEForScatter += bandEnergy[b];\n    }\n\n    if (totalEForScatter > 0.0) {\n      broadbandScatter /= totalEForScatter;\n    }\n\n    // Russian Roulette termination\n    var maxE: f32 = 0.0;\n    for (var b = 0u; b < numBands; b++) {\n      maxE = max(maxE, bandEnergy[b]);\n    }\n\n    if (maxE < params.rrThreshold && maxE > 0.0) {\n      let survivalProb = maxE / params.rrThreshold;\n      if (rand(&rngSeed) > survivalProb) {\n        break; // Terminate\n      }\n      // Boost survivors\n      for (var b = 0u; b < numBands; b++) {\n        bandEnergy[b] /= survivalProb;\n      }\n    } else if (maxE <= 0.0) {\n      break;\n    }\n\n    // Compute reflected direction\n    // Specular: r = d - 2(d·n)n\n    let dDotN = dx * nx + dy * ny + dz * nz;\n    var rx = dx - 2.0 * dDotN * nx;\n    var ry = dy - 2.0 * dDotN * ny;\n    var rz = dz - 2.0 * dDotN * nz;\n\n    // Scattering: probabilistic Lambert vs specular\n    if (rand(&rngSeed) < broadbandScatter) {\n      // Cosine-weighted hemisphere sampling (rejection + normal offset)\n      var sx: f32; var sy: f32; var sz: f32; var lenSq: f32;\n      loop {\n        sx = rand(&rngSeed) * 2.0 - 1.0;\n        sy = rand(&rngSeed) * 2.0 - 1.0;\n        sz = rand(&rngSeed) * 2.0 - 1.0;\n        lenSq = sx * sx + sy * sy + sz * sz;\n        if (lenSq <= 1.0 && lenSq > 1e-6) { break; }\n      }\n      let invLen = 1.0 / sqrt(lenSq);\n      sx *= invLen; sy *= invLen; sz *= invLen;\n      // Offset along normal for cosine distribution\n      rx = sx + nx;\n      ry = sy + ny;\n      rz = sz + nz;\n    }\n\n    // Normalize reflected direction\n    d = normalize3(rx, ry, rz);\n    dx = d.x; dy = d.y; dz = d.z;\n\n    // Offset origin along normal to avoid self-intersection\n    ox = hx + nx * SELF_INTERSECTION_OFFSET;\n    oy = hy + ny * SELF_INTERSECTION_OFFSET;\n    oz = hz + nz * SELF_INTERSECTION_OFFSET;\n  }\n\n  // Write output\n  rayOutputs[rayIdx].chainLength = chainLen;\n  rayOutputs[rayIdx].intersectedReceiver = hitReceiver;\n  rayOutputs[rayIdx].receiverIndex = receiverIdx;\n  rayOutputs[rayIdx].arrivalDirX = arrivalDir.x;\n  rayOutputs[rayIdx].arrivalDirY = arrivalDir.y;\n  rayOutputs[rayIdx].arrivalDirZ = arrivalDir.z;\n  for (var b = 0u; b < min(params.numBands, MAX_BANDS); b++) {\n    rayOutputs[rayIdx].finalBandEnergy[b] = bandEnergy[b];\n  }\n}\n", Y = 64, X = 128, es = 7, ts = 64, ns = 16, rs = 64, is = 16, as = 64, os = 16, ss = 64, cs = 80;
function ls(e, t, n, r, i, a) {
	let o = (e) => e.length > 0 ? e.reduce((e, t) => e + t, 0) / e.length : 0, s = [], c = [];
	for (let r = 0; r < e.length; r++) {
		let l = e[r];
		if (!t[r]) {
			s.push(l);
			continue;
		}
		let u = s.length > 0 ? s[s.length - 1].point : n, d = [
			u[0] - l.point[0],
			u[1] - l.point[1],
			u[2] - l.point[2]
		], f = Math.hypot(d[0], d[1], d[2]) || 1, p = [...s, l], m = l.bandEnergy ?? [];
		c.push({
			intersectedReceiver: !0,
			chain: p,
			chainLength: p.length,
			energy: o(m),
			bandEnergy: [...m],
			time: 0,
			source: "",
			initialPhi: i,
			initialTheta: a,
			totalLength: 0,
			arrivalDirection: [
				d[0] / f,
				d[1] / f,
				d[2] / f
			]
		});
	}
	return {
		path: s.length === 0 ? null : {
			intersectedReceiver: !1,
			chain: s,
			chainLength: s.length,
			energy: o(r),
			bandEnergy: r,
			time: 0,
			source: "",
			initialPhi: i,
			initialTheta: a,
			totalLength: 0
		},
		arrivals: c
	};
}
var us = class {
	device = null;
	pipeline = null;
	bindGroupLayout = null;
	sceneBuf = null;
	gpuBvhNodes = null;
	gpuTriVerts = null;
	gpuTriSurfIdx = null;
	gpuTriNormals = null;
	gpuSurfAcoustic = null;
	gpuReceiverSpheres = null;
	gpuRayInputs = null;
	gpuRayOutputs = null;
	gpuChainBuffer = null;
	gpuParams = null;
	gpuReadbackOutput = null;
	gpuReadbackChain = null;
	config = null;
	maxBatchSize = 0;
	get effectiveBatchSize() {
		return this.maxBatchSize;
	}
	async initialize(e, t, n, r) {
		let i = await an();
		if (!i) return !1;
		this.device = i.device, this.config = n;
		let a = i.device.limits.maxStorageBufferBindingSize, o = i.device.limits.maxBufferSize, s = Math.floor(Math.min(a, o) / 8192);
		if (s < 1) return console.error("[GPU RT] Device storage limits too small for even a single ray chain buffer"), !1;
		let c = Math.max(1, r), l = Math.min(c, s);
		l < c && console.warn(`[GPU RT] batchSize ${c} exceeds device limits; clamped to ${l}`), this.maxBatchSize = l, n.reflectionOrder > Y && console.warn(`[GPU RT] reflectionOrder ${n.reflectionOrder} clamped to ${Y}`);
		let u = n.frequencies.slice(0, es);
		this.sceneBuf = ao(e, t, u), this.gpuBvhNodes = this.createStorageBuffer(this.sceneBuf.bvhNodes), this.gpuTriVerts = this.createStorageBuffer(this.sceneBuf.triangleVertices), this.gpuTriSurfIdx = this.createStorageBuffer(new Uint32Array(this.sceneBuf.triangleSurfaceIndex)), this.gpuTriNormals = this.createStorageBuffer(this.sceneBuf.triangleNormals), this.gpuSurfAcoustic = this.createStorageBuffer(this.sceneBuf.surfaceAcousticData);
		let d = this.sceneBuf.receiverSpheres.length > 0 ? this.sceneBuf.receiverSpheres : /* @__PURE__ */ new Float32Array(4);
		this.gpuReceiverSpheres = this.createStorageBuffer(d);
		let f = l * rs, p = l * as, m = l * X * ss;
		this.gpuRayInputs = this.device.createBuffer({
			size: f,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
		}), this.gpuRayOutputs = this.device.createBuffer({
			size: p,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC
		}), this.gpuChainBuffer = this.device.createBuffer({
			size: m,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC
		}), this.gpuParams = this.device.createBuffer({
			size: cs,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		}), this.gpuReadbackOutput = this.device.createBuffer({
			size: p,
			usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
		}), this.gpuReadbackChain = this.device.createBuffer({
			size: m,
			usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST
		});
		let h = this.device.createShaderModule({ code: uo });
		return this.pipeline = this.device.createComputePipeline({
			layout: "auto",
			compute: {
				module: h,
				entryPoint: "main"
			}
		}), this.bindGroupLayout = this.pipeline.getBindGroupLayout(0), !0;
	}
	async traceBatch(e, t, n) {
		if (!this.device || !this.pipeline || !this.sceneBuf || !this.config) throw Error("[GPU RT] Not initialized");
		if (t > this.maxBatchSize) throw Error(`[GPU RT] rayCount ${t} exceeds maxBatchSize ${this.maxBatchSize}`);
		if (t === 0) return [];
		let r = Math.min(this.config.frequencies.length, es), i = new ArrayBuffer(cs), a = new Uint32Array(i), o = new Float32Array(i);
		a[0] = t, a[1] = Math.min(this.config.reflectionOrder, Y), a[2] = r, a[3] = this.sceneBuf.receiverCount, a[4] = this.sceneBuf.triangleCount, a[5] = this.sceneBuf.nodeCount, a[6] = this.sceneBuf.surfaceCount, a[7] = n, o[8] = this.config.rrThreshold;
		for (let e = 0; e < r; e++) o[12 + e] = this.config.cachedAirAtt[e];
		this.device.queue.writeBuffer(this.gpuParams, 0, i), this.device.queue.writeBuffer(this.gpuRayInputs, 0, e.buffer, e.byteOffset, t * rs);
		let s = this.device.createBindGroup({
			layout: this.bindGroupLayout,
			entries: [
				{
					binding: 0,
					resource: { buffer: this.gpuParams }
				},
				{
					binding: 1,
					resource: { buffer: this.gpuBvhNodes }
				},
				{
					binding: 2,
					resource: { buffer: this.gpuTriVerts }
				},
				{
					binding: 3,
					resource: { buffer: this.gpuTriSurfIdx }
				},
				{
					binding: 4,
					resource: { buffer: this.gpuTriNormals }
				},
				{
					binding: 5,
					resource: { buffer: this.gpuSurfAcoustic }
				},
				{
					binding: 6,
					resource: { buffer: this.gpuReceiverSpheres }
				},
				{
					binding: 7,
					resource: { buffer: this.gpuRayInputs }
				},
				{
					binding: 8,
					resource: { buffer: this.gpuRayOutputs }
				},
				{
					binding: 9,
					resource: { buffer: this.gpuChainBuffer }
				}
			]
		}), c = Math.ceil(t / ts), l = this.device.createCommandEncoder(), u = l.beginComputePass();
		u.setPipeline(this.pipeline), u.setBindGroup(0, s), u.dispatchWorkgroups(c), u.end();
		let d = t * as, f = t * X * ss;
		l.copyBufferToBuffer(this.gpuRayOutputs, 0, this.gpuReadbackOutput, 0, d), l.copyBufferToBuffer(this.gpuChainBuffer, 0, this.gpuReadbackChain, 0, f), this.device.queue.submit([l.finish()]), await this.gpuReadbackOutput.mapAsync(GPUMapMode.READ, 0, d), await this.gpuReadbackChain.mapAsync(GPUMapMode.READ, 0, f);
		let p = new Float32Array(this.gpuReadbackOutput.getMappedRange(0, d).slice(0)), m = new Float32Array(this.gpuReadbackChain.getMappedRange(0, f).slice(0));
		return this.gpuReadbackOutput.unmap(), this.gpuReadbackChain.unmap(), this.parseResults(p, m, e, t, r);
	}
	parseResults(e, t, n, r, i) {
		let a = Array(r), o = this.sceneBuf;
		for (let s = 0; s < r; s++) {
			let r = s * is, c = new Uint32Array(e.buffer, r * 4, is)[0], l = [];
			for (let t = 0; t < i; t++) l.push(e[r + 8 + t]);
			let u = [], d = [], f = s * X;
			for (let e = 0; e < c; e++) {
				let n = (f + e) * os, r = new Uint32Array(t.buffer, n * 4, os), a = t[n], s = t[n + 1], c = t[n + 2], l = t[n + 3], p = r[4], m = t[n + 6], h = t[n + 7], g = [], _;
				for (let e = 0; e < i; e++) g.push(t[n + 8 + e]);
				if (p >= o.surfaceCount) {
					let e = p - o.surfaceCount;
					_ = o.receiverUuidMap[e] ?? "", d.push(!0);
				} else _ = o.surfaceUuidMap[p] ?? "", d.push(!1);
				u.push({
					point: [
						a,
						s,
						c
					],
					distance: l,
					object: _,
					faceNormal: [
						0,
						0,
						0
					],
					faceIndex: -1,
					faceMaterialIndex: -1,
					angle: m,
					energy: h,
					bandEnergy: g
				});
			}
			let p = s * ns, m = [
				n[p],
				n[p + 1],
				n[p + 2]
			], h = n[p + 6], g = n[p + 7];
			a[s] = ls(u, d, m, l, h, g);
		}
		return a;
	}
	dispose() {
		let e = [
			this.gpuBvhNodes,
			this.gpuTriVerts,
			this.gpuTriSurfIdx,
			this.gpuTriNormals,
			this.gpuSurfAcoustic,
			this.gpuReceiverSpheres,
			this.gpuRayInputs,
			this.gpuRayOutputs,
			this.gpuChainBuffer,
			this.gpuParams,
			this.gpuReadbackOutput,
			this.gpuReadbackChain
		];
		for (let t of e) t && t.destroy();
		this.gpuBvhNodes = null, this.gpuTriVerts = null, this.gpuTriSurfIdx = null, this.gpuTriNormals = null, this.gpuSurfAcoustic = null, this.gpuReceiverSpheres = null, this.gpuRayInputs = null, this.gpuRayOutputs = null, this.gpuChainBuffer = null, this.gpuParams = null, this.gpuReadbackOutput = null, this.gpuReadbackChain = null, this.pipeline = null, this.bindGroupLayout = null, this.device = null, this.sceneBuf = null, this.config = null;
	}
	createStorageBuffer(e) {
		let t = Math.max(e.byteLength, 16), n = this.device.createBuffer({
			size: t,
			usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
		});
		return this.device.queue.writeBuffer(n, 0, e.buffer, e.byteOffset, e.byteLength), n;
	}
}, Z = () => new Worker(new URL(
	/* @vite-ignore */
	"/assets/filter.worker-BqU3-Dw-.js",
	"" + import.meta.url
)), { floor: Q, abs: $ } = Math;
t.BufferGeometry.prototype.computeBoundsTree = r, t.BufferGeometry.prototype.disposeBoundsTree = i, t.Mesh.prototype.raycast = n;
var ds = class extends e {
	roomID;
	sourceIDs;
	surfaceIDs;
	receiverIDs;
	updateInterval;
	reflectionOrder;
	raycaster;
	intersections;
	_isRunning;
	intervals;
	rayBufferGeometry;
	rayBufferAttribute;
	colorBufferAttribute;
	rays;
	rayPositionIndex;
	maxrays;
	intersectableObjects;
	paths;
	stats;
	messageHandlerIDs;
	statsUpdatePeriod;
	lastTime;
	_runningWithoutReceivers;
	frequencies;
	allReceiverData;
	hits;
	_pointSize;
	chartdata;
	passes;
	_raysVisible;
	_pointsVisible;
	_invertedDrawStyle;
	__start_time;
	__calc_time;
	__num_checked_paths;
	responseOverlayElement;
	quickEstimateResults;
	responseByIntensity;
	plotData;
	intensitySampleRate;
	validRayCount;
	plotStyle;
	bvh;
	observed_name;
	_cachedAirAtt;
	hybrid;
	transitionOrder;
	convergenceThreshold;
	autoStop;
	rrThreshold;
	convergenceMetrics;
	_energyHistogram;
	_histogramBinWidth;
	_histogramNumBins;
	_lastConvergenceCheck;
	_convergenceCheckInterval;
	_directivityRefPressures;
	maxStoredPaths;
	edgeDiffractionEnabled;
	lateReverbTailEnabled;
	tailCrossfadeTime;
	tailCrossfadeDuration;
	_edgeGraph;
	gpuEnabled;
	gpuBatchSize;
	_gpuRayTracer = null;
	_gpuRunning = !1;
	_rafId = 0;
	hrtfSubjectId;
	headYaw;
	headPitch;
	headRoll;
	binauralImpulseResponse;
	binauralPlaying = !1;
	constructor(e) {
		super(e), this.kind = "ray-tracer", e = {
			...A,
			...e
		}, this.uuid = e.uuid || this.uuid, this.name = e.name || A.name, this.observed_name = dn(this.name), this.responseOverlayElement = document.querySelector("#response-overlay") || document.createElement("div"), this.responseOverlayElement.style.backgroundColor = "#FFFFFF", this.sourceIDs = e.sourceIDs || A.sourceIDs, this.surfaceIDs = e.surfaceIDs || A.surfaceIDs, this.roomID = e.roomID || A.roomID, this.receiverIDs = e.receiverIDs || A.receiverIDs, this.updateInterval = e.updateInterval || A.updateInterval, this.reflectionOrder = e.reflectionOrder || A.reflectionOrder, this._isRunning = e.isRunning || A.isRunning, this._runningWithoutReceivers = e.runningWithoutReceivers || A.runningWithoutReceivers, this.frequencies = e.frequencies || A.frequencies, this._cachedAirAtt = T(this.frequencies, this.temperature), this.intervals = [], this.plotData = [], this.plotStyle = e.plotStyle || A.plotStyle, this.lastTime = Date.now(), this.statsUpdatePeriod = 100, this._pointSize = e.pointSize || A.pointSize, this.validRayCount = 0, this.intensitySampleRate = 256, this.quickEstimateResults = {};
		let n = typeof e.raysVisible == "boolean";
		this._raysVisible = n ? e.raysVisible : A.raysVisible;
		let r = typeof e.pointsVisible == "boolean";
		this._pointsVisible = r ? e.pointsVisible : A.pointsVisible;
		let i = typeof e.invertedDrawStyle == "boolean";
		this._invertedDrawStyle = i ? e.invertedDrawStyle : A.invertedDrawStyle, this.passes = e.passes || A.passes, this.raycaster = new t.Raycaster(), this.rayBufferGeometry = new t.BufferGeometry(), this.rayBufferGeometry.name = "raytracer-ray-buffer-geometry", this.maxrays = 1e6 - 1, this.rayBufferAttribute = new t.Float32BufferAttribute(new Float32Array(this.maxrays), 3), this.rayBufferAttribute.setUsage(t.DynamicDrawUsage), this.rayBufferGeometry.setAttribute("position", this.rayBufferAttribute), this.rayBufferGeometry.setDrawRange(0, this.maxrays), this.colorBufferAttribute = new t.Float32BufferAttribute(new Float32Array(this.maxrays), 2), this.colorBufferAttribute.setUsage(t.DynamicDrawUsage), this.rayBufferGeometry.setAttribute("color", this.colorBufferAttribute), this.chartdata = [], this.hybrid = !1, this.transitionOrder = 2, this.convergenceThreshold = e.convergenceThreshold ?? A.convergenceThreshold, this.autoStop = e.autoStop ?? A.autoStop, this.rrThreshold = e.rrThreshold ?? A.rrThreshold, this.maxStoredPaths = e.maxStoredPaths ?? A.maxStoredPaths, this.edgeDiffractionEnabled = e.edgeDiffractionEnabled ?? A.edgeDiffractionEnabled, this.lateReverbTailEnabled = e.lateReverbTailEnabled ?? A.lateReverbTailEnabled, this.tailCrossfadeTime = e.tailCrossfadeTime ?? A.tailCrossfadeTime, this.tailCrossfadeDuration = e.tailCrossfadeDuration ?? A.tailCrossfadeDuration, this.gpuEnabled = e.gpuEnabled ?? A.gpuEnabled, this.gpuBatchSize = e.gpuBatchSize ?? A.gpuBatchSize, this.hrtfSubjectId = e.hrtfSubjectId ?? "D1", this.headYaw = e.headYaw ?? 0, this.headPitch = e.headPitch ?? 0, this.headRoll = e.headRoll ?? 0, this._edgeGraph = null, this._histogramBinWidth = ee, this._histogramNumBins = ne, this._convergenceCheckInterval = 500, this._resetConvergenceState(), this.rays = new t.LineSegments(this.rayBufferGeometry, new t.LineBasicMaterial({
			fog: !1,
			color: 2631977,
			transparent: !0,
			opacity: .2,
			premultipliedAlpha: !0,
			blending: t.NormalBlending,
			depthFunc: t.AlwaysDepth,
			name: "raytracer-rays-material"
		})), this.rays.renderOrder = -.5, this.rays.frustumCulled = !1, h.scene.add(this.rays);
		var a = new t.ShaderMaterial({
			fog: !1,
			vertexShader: sn.vs,
			fragmentShader: sn.fs,
			transparent: !0,
			premultipliedAlpha: !0,
			uniforms: {
				drawStyle: { value: nt.ENERGY },
				inverted: { value: 0 },
				pointScale: { value: this._pointSize }
			},
			blending: t.NormalBlending,
			name: "raytracer-points-material"
		});
		this.hits = new t.Points(this.rayBufferGeometry, a), this.hits.frustumCulled = !1, h.scene.add(this.hits), this.rayPositionIndex = 0, Object.defineProperty(this.raycaster, "firstHitOnly", {
			value: !0,
			writable: !0
		}), this.intersections = [], this.findIDs(), this.intersectableObjects = [], this.paths = e.paths || A.paths, this.stats = {
			numRaysShot: {
				name: "# of rays shot",
				value: 0
			},
			numValidRayPaths: {
				name: "# of valid rays",
				value: 0
			}
		}, h.overlays.global.addCell("Valid Rays", this.validRayCount, {
			id: this.uuid + "-valid-ray-count",
			hidden: !0,
			formatter: (e) => String(e)
		}), this.messageHandlerIDs = [], m.postMessage("STATS_SETUP", this.stats), this.messageHandlerIDs.push(m.addMessageHandler("RAYTRACER_SOURCE_CHANGE", (e, ...t) => {
			console.log(t && t[0] && t[0] instanceof Array && t[1] && t[1] === this.uuid), t && t[0] && t[0] instanceof Array && t[1] && t[1] === this.uuid && (this.sourceIDs = t[0].map((e) => e.id));
		})), this.messageHandlerIDs.push(m.addMessageHandler("RAYTRACER_RECEIVER_CHANGE", (e, ...t) => {
			t && t[0] && t[0] instanceof Array && t[1] && t[1] === this.uuid && (this.receiverIDs = t[0].map((e) => e.id));
		})), this.messageHandlerIDs.push(m.addMessageHandler("SHOULD_REMOVE_CONTAINER", (e, ...t) => {
			let n = t[0];
			n && (console.log(n), this.sourceIDs.includes(n) ? this.sourceIDs = this.sourceIDs.filter((e) => e != n) : this.receiverIDs.includes(n) && (this.receiverIDs = this.receiverIDs.filter((e) => e != n)));
		})), this.step = this.step.bind(this), this.calculateImpulseResponse = this.calculateImpulseResponse.bind(this);
	}
	update = () => {};
	get temperature() {
		return this.room?.temperature ?? 20;
	}
	get c() {
		return E(this.temperature);
	}
	save() {
		let { name: e, kind: t, uuid: n, autoCalculate: r, roomID: i, sourceIDs: a, surfaceIDs: o, receiverIDs: s, updateInterval: c, passes: l, pointSize: u, reflectionOrder: d, runningWithoutReceivers: f, raysVisible: p, pointsVisible: m, invertedDrawStyle: h, plotStyle: g, paths: _, frequencies: v, convergenceThreshold: y, autoStop: b, rrThreshold: x, maxStoredPaths: S, edgeDiffractionEnabled: C, lateReverbTailEnabled: w, tailCrossfadeTime: T, tailCrossfadeDuration: E, gpuEnabled: D, gpuBatchSize: ee, hrtfSubjectId: te, headYaw: ne, headPitch: re, headRoll: O } = this;
		return {
			name: e,
			kind: t,
			uuid: n,
			autoCalculate: r,
			roomID: i,
			sourceIDs: a,
			surfaceIDs: o,
			receiverIDs: s,
			updateInterval: c,
			passes: l,
			pointSize: u,
			reflectionOrder: d,
			runningWithoutReceivers: f,
			raysVisible: p,
			pointsVisible: m,
			invertedDrawStyle: h,
			plotStyle: g,
			paths: _,
			frequencies: v,
			convergenceThreshold: y,
			autoStop: b,
			rrThreshold: x,
			maxStoredPaths: S,
			edgeDiffractionEnabled: C,
			lateReverbTailEnabled: w,
			tailCrossfadeTime: T,
			tailCrossfadeDuration: E,
			gpuEnabled: D,
			gpuBatchSize: ee,
			hrtfSubjectId: te,
			headYaw: ne,
			headPitch: re,
			headRoll: O
		};
	}
	removeMessageHandlers() {
		this.messageHandlerIDs.forEach((e) => {
			m.removeMessageHandler(e[0], e[1]);
		});
	}
	dispose() {
		this._isRunning && (this._isRunning = !1, this._gpuRunning = !1, cancelAnimationFrame(this._rafId), this._rafId = 0, this.intervals.forEach((e) => window.clearInterval(e)), this.intervals = []), this._disposeGpu(), this.removeMessageHandlers(), cn(this.uuid), h.scene.remove(this.rays), h.scene.remove(this.hits);
	}
	addSource(e) {
		_.getState().containers[e.uuid] = e, this.sourceIDs.includes(e.uuid) || this.sourceIDs.push(e.uuid), this.findIDs();
	}
	addReceiver(e) {
		_.getState().containers[e.uuid] = e, this.receiverIDs.includes(e.uuid) || this.receiverIDs.push(e.uuid), this.findIDs();
	}
	mapIntersectableObjects() {
		let e = [];
		this.room.surfaces.traverse((t) => {
			t.kind && t.kind === "surface" && e.push(t.mesh);
		}), this.intersectableObjects = this.runningWithoutReceivers ? e : e.concat(this.receivers);
	}
	findIDs() {
		let e = _.getState().containers;
		this.sourceIDs = G(this.sourceIDs, K(e, "source")), this.receiverIDs = G(this.receiverIDs, K(e, "receiver")), this.surfaceIDs = G(this.surfaceIDs, K(e, "surface")), this.roomID = lt(this.roomID, K(e, "room")), this.mapIntersectableObjects();
	}
	setDrawStyle(e) {
		this.hits.material.uniforms.drawStyle.value = e, this.hits.material.needsUpdate = !0, h.needsToRender = !0;
	}
	setPointScale(e) {
		this._pointSize = e, this.hits.material.uniforms.pointScale.value = this._pointSize, this.hits.material.needsUpdate = !0, h.needsToRender = !0;
	}
	incrementRayPositionIndex() {
		return this.rayPositionIndex < this.maxrays ? this.rayPositionIndex++ : (this.rayPositionIndex = 0, this.rayPositionIndexDidOverflow = !0, this.rayPositionIndex);
	}
	rayPositionIndexDidOverflow = !1;
	appendRay(e, t, n = 1, r = 1) {
		this.rayBufferAttribute.setXYZ(this.incrementRayPositionIndex(), e[0], e[1], e[2]), this.colorBufferAttribute.setXY(this.rayPositionIndex, n, r), this.rayBufferAttribute.setXYZ(this.incrementRayPositionIndex(), t[0], t[1], t[2]), this.colorBufferAttribute.setXY(this.rayPositionIndex, n, r), this.rayBufferGeometry.setDrawRange(0, this.rayPositionIndexDidOverflow ? this.maxrays : this.rayPositionIndex);
	}
	flushRayBuffer() {
		this.rayBufferAttribute.needsUpdate = !0, this.rayBufferAttribute.version++, this.colorBufferAttribute.needsUpdate = !0, this.colorBufferAttribute.version++;
	}
	inFrontOf(e, t) {
		return cr(e, t);
	}
	traceRay(e, t, n, r, i, a, o, s = 1, c = [], l) {
		return ur(this.raycaster, this.intersectableObjects, this.frequencies, this._cachedAirAtt, this.rrThreshold, e, t, n, r, i, a, o, s, c, l);
	}
	startQuickEstimate(e = this.frequencies, t = 1e3) {
		let n = this.runningWithoutReceivers;
		this.runningWithoutReceivers = !0;
		let r = 0;
		this.quickEstimateResults = {}, this.sourceIDs.forEach((e) => {
			this.quickEstimateResults[e] = [];
		}), this.intervals.push(window.setInterval(() => {
			for (let n = 0; n < this.passes; n++, r++) for (let n = 0; n < this.sourceIDs.length; n++) {
				let r = this.sourceIDs[n], i = _.getState().containers[r];
				this.quickEstimateResults[r].push(this.quickEstimateStep(i, e, t));
			}
			r >= t ? (this.intervals.forEach((e) => window.clearInterval(e)), this.runningWithoutReceivers = n, console.log(this.quickEstimateResults)) : console.log((r / t * 100).toFixed(1) + "%");
		}, this.updateInterval));
	}
	quickEstimateStep(e, t, n) {
		let r = ue(this.raycaster, this.intersectableObjects, e.position, e.initialIntensity, t, this.temperature);
		return this.stats.numRaysShot.value++, r;
	}
	startAllMonteCarlo() {
		this._lastConvergenceCheck = Date.now(), this._rafId &&= (cancelAnimationFrame(this._rafId), 0);
		let e = () => {
			if (!this._isRunning) return;
			let t = performance.now();
			do
				this.stepStratified(this.passes);
			while (performance.now() - t < 12);
			this.flushRayBuffer(), h.needsToRender = !0;
			let n = Date.now();
			this.autoStop && n - this._lastConvergenceCheck >= this._convergenceCheckInterval && (this._lastConvergenceCheck = n, this._updateConvergenceMetrics(), this.convergenceMetrics.convergenceRatio < this.convergenceThreshold && this.convergenceMetrics.t30Count >= 3) ? this.isRunning = !1 : this._rafId = requestAnimationFrame(e);
		};
		this._rafId = requestAnimationFrame(e);
	}
	stepStratified(e) {
		if (e <= 0) return;
		let n = Math.floor(Math.sqrt(e));
		for (; n > 1 && e % n !== 0;) n--;
		let r = e / n;
		for (let e = 0; e < this.sourceIDs.length; e++) {
			let i = _.getState().containers[this.sourceIDs[e]], a = i.phi, o = i.theta, s = i.position, c = i.rotation, l = i.directivityHandler;
			this._directivityRefPressures ||= /* @__PURE__ */ new Map();
			let u = this.sourceIDs[e], d = this._directivityRefPressures.get(u);
			if (!d || d.length !== this.frequencies.length) {
				d = Array(this.frequencies.length);
				for (let e = 0; e < this.frequencies.length; e++) d[e] = l.getPressureAtPosition(0, this.frequencies[e], 0, 0);
				this._directivityRefPressures.set(u, d);
			}
			for (let e = 0; e < n; e++) for (let i = 0; i < r; i++) {
				this.__num_checked_paths += 1;
				let f = (e + Math.random()) / n * a, p = (i + Math.random()) / r * o, m = w(f, p), h = new t.Vector3().setFromSphericalCoords(1, m[0], m[1]);
				h.applyEuler(c);
				let g = Array(this.frequencies.length);
				for (let e = 0; e < this.frequencies.length; e++) {
					let t = 1;
					try {
						let n = l.getPressureAtPosition(0, this.frequencies[e], f, p), r = d[e];
						typeof n == "number" && typeof r == "number" && r > 0 && (t = (n / r) ** 2);
					} catch {}
					g[e] = t;
				}
				let _ = [], v = this.traceRay(s, h, this.reflectionOrder, g, u, f, p, 1, [], _);
				this._handleTracedPath(v, s, u, _), this.stats.numRaysShot.value++;
			}
		}
	}
	_handleTracedPath(e, t, n, r = []) {
		if (this._runningWithoutReceivers) {
			if (!e) return;
			this.appendRay([
				t.x,
				t.y,
				t.z
			], e.chain[0].point, e.chain[0].energy || 1, e.chain[0].angle);
			for (let t = 1; t < e.chain.length; t++) this.appendRay(e.chain[t - 1].point, e.chain[t].point, e.chain[t].energy || 1, e.chain[t].angle);
			let r = e.chain[e.chain.length - 1].object;
			this._pushPathWithEviction(r, e), _.getState().containers[n].numRays += 1;
		} else if (r.length > 0) {
			this._drawChain(t, e?.chain.length ? e.chain : r[r.length - 1].chain), this.validRayCount += 1;
			for (let e of r) {
				this.stats.numValidRayPaths.value++;
				let t = e.chain[e.chain.length - 1].object;
				this._pushPathWithEviction(t, e), this._addToEnergyHistogram(t, e);
			}
			h.overlays.global.setCellValue(this.uuid + "-valid-ray-count", this.validRayCount), _.getState().containers[n].numRays += 1;
		}
	}
	_drawChain(e, t) {
		this.appendRay([
			e.x,
			e.y,
			e.z
		], t[0].point, t[0].energy || 1, t[0].angle);
		for (let e = 1; e < t.length; e++) this.appendRay(t[e - 1].point, t[e].point, t[e].energy || 1, t[e].angle);
	}
	_pushPathWithEviction(e, t) {
		let n = _.getState().containers[e], r = t.chain[t.chain.length - 1], i = n?.position && r?.point ? dr(r.point, n.position) : 0;
		si(t, this.c, i);
		let a = Math.max(1, this.maxStoredPaths | 0);
		if (!this.paths[e]) {
			this.paths[e] = [t];
			return;
		}
		let o = this.paths[e];
		if (o.length >= a) {
			let e = o.length - a + 1;
			e > 0 && o.splice(0, e);
		}
		o.push(t);
	}
	_addToEnergyHistogram(e, t) {
		io(this._energyHistogram, e, t, this.frequencies, this.c, this._histogramBinWidth, this._histogramNumBins);
	}
	step() {
		for (let e = 0; e < this.sourceIDs.length; e++) {
			this.__num_checked_paths += 1;
			let n = Math.random() * _.getState().containers[this.sourceIDs[e]].theta, r = Math.random() * _.getState().containers[this.sourceIDs[e]].phi, i = _.getState().containers[this.sourceIDs[e]].position, a = _.getState().containers[this.sourceIDs[e]].rotation, o = w(r, n), s = new t.Vector3().setFromSphericalCoords(1, o[0], o[1]);
			s.applyEuler(a);
			let c = _.getState().containers[this.sourceIDs[e]].directivityHandler;
			this._directivityRefPressures ||= /* @__PURE__ */ new Map();
			let l = this.sourceIDs[e], u = this._directivityRefPressures.get(l);
			if (!u || u.length !== this.frequencies.length) {
				u = Array(this.frequencies.length);
				for (let e = 0; e < this.frequencies.length; e++) u[e] = c.getPressureAtPosition(0, this.frequencies[e], 0, 0);
				this._directivityRefPressures.set(l, u);
			}
			let d = Array(this.frequencies.length);
			for (let e = 0; e < this.frequencies.length; e++) {
				let t = 1;
				try {
					let i = c.getPressureAtPosition(0, this.frequencies[e], r, n), a = u[e];
					typeof i == "number" && typeof a == "number" && a > 0 && (t = (i / a) ** 2);
				} catch {}
				d[e] = t;
			}
			let f = [], p = this.traceRay(i, s, this.reflectionOrder, d, this.sourceIDs[e], r, n, 1, [], f);
			this._handleTracedPath(p, i, this.sourceIDs[e], f), this.stats.numRaysShot.value++;
		}
	}
	_resetConvergenceState() {
		let e = no(this.frequencies.length);
		this.convergenceMetrics = e.convergenceMetrics, this._energyHistogram = e.energyHistogram, this._lastConvergenceCheck = e.lastConvergenceCheck;
	}
	_updateConvergenceMetrics() {
		ro(this.convergenceMetrics, this._energyHistogram, this.frequencies, this.receiverIDs, this.__num_checked_paths, this.validRayCount, this._histogramBinWidth, this._histogramNumBins, this.uuid);
	}
	start() {
		this._isRunning = !0, this._cachedAirAtt = T(this.frequencies, this.temperature), this.mapIntersectableObjects(), this._edgeGraph = this.edgeDiffractionEnabled && this.room ? de(this.room.allSurfaces) : null, this.__start_time = Date.now(), this.__num_checked_paths = 0, this._resetConvergenceState(), this.gpuEnabled ? this._startGpuMonteCarlo() : this.startAllMonteCarlo();
	}
	stop() {
		this._isRunning = !1, this.__calc_time = Date.now() - this.__start_time, this._gpuRunning = !1, this._gpuRayTracer && setTimeout(() => this._disposeGpu(), 0), cancelAnimationFrame(this._rafId), this._rafId = 0, this.intervals.forEach((e) => {
			window.clearInterval(e);
		}), this.intervals = [], Object.keys(this.paths).forEach((e) => {
			let t = this.__calc_time / 1e3, n = this.paths[e].length, r = n / t, i = this.__num_checked_paths, a = i / t;
			console.log({
				calc_time: t,
				num_valid_rays: n,
				valid_ray_rate: r,
				num_checks: i,
				check_rate: a
			}), this.paths[e].forEach((e) => {
				e.time = 0, e.totalLength = 0;
				for (let t = 0; t < e.chain.length; t++) e.totalLength += e.chain[t].distance, e.time += e.chain[t].distance / this.c;
			});
		}), this.edgeDiffractionEnabled && this._edgeGraph && this._edgeGraph.edges.length > 0 && this._computeDiffractionPaths(), this.mapIntersectableObjects(), this.reportImpulseResponse();
	}
	_computeDiffractionPaths() {
		if (!this._edgeGraph) return;
		let e = _.getState().containers, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		for (let t of this.sourceIDs) {
			let i = e[t];
			if (i) {
				n.set(t, [
					i.position.x,
					i.position.y,
					i.position.z
				]);
				let e = i.directivityHandler, a = Array(this.frequencies.length);
				for (let t = 0; t < this.frequencies.length; t++) a[t] = e.getPressureAtPosition(0, this.frequencies[t], 0, 0);
				r.set(t, {
					handler: e,
					refPressures: a,
					quaternion: i.quaternion.clone()
				});
			}
		}
		let i = /* @__PURE__ */ new Map();
		for (let t of this.receiverIDs) {
			let n = e[t];
			n && i.set(t, [
				n.position.x,
				n.position.y,
				n.position.z
			]);
		}
		let a = [];
		this.room.surfaces.traverse((e) => {
			e.kind && e.kind === "surface" && a.push(e.mesh);
		});
		let o = rt(this._edgeGraph, n, i, this.frequencies, this.c, this.temperature, this.raycaster, a);
		for (let e of o) {
			let a = r.get(e.sourceId);
			if (a) {
				let r = n.get(e.sourceId), i = new t.Vector3(e.diffractionPoint[0] - r[0], e.diffractionPoint[1] - r[1], e.diffractionPoint[2] - r[2]), [o, s] = C(i, a.quaternion);
				for (let t = 0; t < this.frequencies.length; t++) try {
					let n = a.handler.getPressureAtPosition(0, this.frequencies[t], o, s), r = a.refPressures[t];
					typeof n == "number" && typeof r == "number" && r > 0 && (e.bandEnergy[t] *= (n / r) ** 2);
				} catch {}
			}
			let o = e.bandEnergy.reduce((e, t) => e + t, 0) / e.bandEnergy.length, s = i.get(e.receiverId), c = tt({
				x: s[0],
				y: s[1],
				z: s[2]
			}, {
				x: e.diffractionPoint[0],
				y: e.diffractionPoint[1],
				z: e.diffractionPoint[2]
			}), l = n.get(e.sourceId), u = Math.sqrt((e.diffractionPoint[0] - l[0]) ** 2 + (e.diffractionPoint[1] - l[1]) ** 2 + (e.diffractionPoint[2] - l[2]) ** 2), d = e.totalDistance - u, f = {
				intersectedReceiver: !0,
				chain: [{
					distance: u,
					point: e.diffractionPoint,
					object: e.edge.surface0Id,
					faceNormal: e.edge.normal0,
					faceIndex: -1,
					faceMaterialIndex: -1,
					angle: 0,
					energy: o,
					bandEnergy: e.bandEnergy
				}, {
					distance: d,
					point: s,
					object: e.receiverId,
					faceNormal: [
						0,
						0,
						0
					],
					faceIndex: -1,
					faceMaterialIndex: -1,
					angle: 0,
					energy: o,
					bandEnergy: e.bandEnergy
				}],
				chainLength: 2,
				energy: o,
				bandEnergy: e.bandEnergy,
				time: e.time,
				source: e.sourceId,
				initialPhi: 0,
				initialTheta: 0,
				totalLength: e.totalDistance,
				arrivalDirection: c
			};
			this._pushPathWithEviction(e.receiverId, f);
		}
	}
	async reportImpulseResponse() {
		if (this.receiverIDs.length === 0 || this.sourceIDs.length === 0) return;
		let e = _.getState().containers, t = P.sampleRate, n = [];
		for (let e of this.sourceIDs) for (let t of this.receiverIDs) {
			if (!this.paths[t] || this.paths[t].length === 0) continue;
			let r = this.paths[t].filter((t) => t.source === e);
			r.length > 0 && n.push({
				sourceId: e,
				receiverId: t,
				paths: r
			});
		}
		if (n.length !== 0) {
			s("SHOW_PROGRESS", {
				message: "Calculating impulse response...",
				progress: 0,
				solverUuid: this.uuid
			});
			for (let r = 0; r < n.length; r++) {
				let { sourceId: i, receiverId: a, paths: o } = n[r], c = e[i]?.name || "Source", l = e[a]?.name || "Receiver", u = Math.round(r / n.length * 100);
				s("UPDATE_PROGRESS", {
					progress: u,
					message: `Calculating IR: ${c} → ${l}`
				});
				try {
					let { normalizedSignal: e } = await this.calculateImpulseResponseForPair(i, a, o);
					i === this.sourceIDs[0] && a === this.receiverIDs[0] && this.calculateImpulseResponse().then((e) => {
						this.impulseResponse = e;
					}).catch(console.error);
					let n = oe, r = Math.max(1, Math.floor(e.length / n)), u = [];
					for (let n = 0; n < e.length; n += r) u.push({
						time: n / t,
						amplitude: e[n]
					});
					let d = `${this.uuid}-ir-${i}-${a}`, f = g.getState().results[d], p = {
						kind: v.ImpulseResponse,
						name: `IR: ${c} → ${l}`,
						uuid: d,
						from: this.uuid,
						info: {
							sampleRate: t,
							sourceName: c,
							receiverName: l,
							sourceId: i,
							receiverId: a
						},
						data: u
					};
					f ? s("UPDATE_RESULT", {
						uuid: d,
						result: p
					}) : s("ADD_RESULT", p);
				} catch (e) {
					console.error(`Failed to calculate impulse response for ${i} -> ${a}:`, e);
				}
			}
			s("HIDE_PROGRESS", void 0);
		}
	}
	async calculateImpulseResponseForPair(e, t, n, r = 100, i = this.frequencies, a = P.sampleRate) {
		let o;
		this.lateReverbTailEnabled && this._energyHistogram[t] && (o = {
			energyHistogram: this._energyHistogram[t],
			crossfadeTime: this.tailCrossfadeTime,
			crossfadeDuration: this.tailCrossfadeDuration,
			histogramBinWidth: this._histogramBinWidth,
			frequencies: i
		});
		let s = Number(this.stats.numRaysShot?.value) || n.length;
		return ri(e, t, n, r, i, this.temperature, a, o, s);
	}
	async calculateImpulseResponseForDisplay(e = 100, t = this.frequencies, n = P.sampleRate, r) {
		let i = W(this.receiverIDs, this.paths, r), a;
		this.lateReverbTailEnabled && this._energyHistogram[i] && (a = {
			energyHistogram: this._energyHistogram[i],
			crossfadeTime: this.tailCrossfadeTime,
			crossfadeDuration: this.tailCrossfadeDuration,
			histogramBinWidth: this._histogramBinWidth,
			frequencies: t
		});
		let o = Number(this.stats.numRaysShot?.value) || void 0;
		return ii(this.receiverIDs, this.sourceIDs, this.paths, e, t, this.temperature, n, a, i, o);
	}
	clearRays() {
		if (this.room) for (let e = 0; e < this.room.allSurfaces.length; e++) this.room.allSurfaces[e].resetHits();
		this.validRayCount = 0, h.overlays.global.setCellValue(this.uuid + "-valid-ray-count", this.validRayCount), this.rayBufferGeometry.setDrawRange(0, 1), this.rayPositionIndex = 0, this.rayPositionIndexDidOverflow = !1, this.stats.numRaysShot.value = 0, this.stats.numValidRayPaths.value = 0, m.postMessage("STATS_UPDATE", this.stats), this.sourceIDs.forEach((e) => {
			_.getState().containers[e].numRays = 0;
		}), this.paths = {}, this.mapIntersectableObjects(), h.needsToRender = !0, this.impulseResponse = void 0, this.clearImpulseResponseResults();
	}
	clearImpulseResponseResults() {
		let e = g.getState().results;
		Object.keys(e).forEach((t) => {
			let n = e[t];
			n.from === this.uuid && n.kind === v.ImpulseResponse && s("REMOVE_RESULT", t);
		});
	}
	reflectionLossFunction(e, t, n) {
		return q(e, t, n);
	}
	calculateReflectionLoss(e = this.frequencies) {
		let [t, n] = li(this.paths, this.room, this.receiverIDs, e);
		return this.allReceiverData = t, this.chartdata = n, [this.allReceiverData, n];
	}
	getReceiverIntersectionPoints(e) {
		return this.paths && this.paths[e] && this.paths[e].length > 0 ? this.paths[e].map((e) => new t.Vector3().fromArray(e.chain[e.chain.length - 1].point)) : [];
	}
	calculateResponseByIntensity(e = this.frequencies, t = this.temperature) {
		let n = ui(this.indexedPaths, this.receiverIDs, this.sourceIDs, e, t, this.intensitySampleRate);
		return n && (this.responseByIntensity = n), this.responseByIntensity;
	}
	resampleResponseByIntensity(e = this.intensitySampleRate) {
		if (this.responseByIntensity) {
			let t = O(this.responseByIntensity, e);
			return t && (this.responseByIntensity = t), this.responseByIntensity;
		}
		console.warn("no data yet");
	}
	calculateT30(e, t) {
		if (this.responseByIntensity) {
			let n = e ? [e] : this.receiverIDs, r = t ? [t] : this.sourceIDs;
			for (let e of n) for (let t of r) this.responseByIntensity[e]?.[t] && D(this.responseByIntensity, e, t);
		}
		return this.responseByIntensity;
	}
	calculateT20(e, t) {
		if (this.responseByIntensity) {
			let n = e ? [e] : this.receiverIDs, r = t ? [t] : this.sourceIDs;
			for (let e of n) for (let t of r) this.responseByIntensity[e]?.[t] && re(this.responseByIntensity, e, t);
		}
		return this.responseByIntensity;
	}
	calculateT60(e, t) {
		if (this.responseByIntensity) {
			let n = e ? [e] : this.receiverIDs, r = t ? [t] : this.sourceIDs;
			for (let e of n) for (let t of r) this.responseByIntensity[e]?.[t] && at(this.responseByIntensity, e, t);
		}
		return this.responseByIntensity;
	}
	onParameterConfigFocus() {
		console.log("focus"), console.log(h.overlays.global.cells), h.overlays.global.showCell(this.uuid + "-valid-ray-count");
	}
	onParameterConfigBlur() {
		console.log("blur"), h.overlays.global.hideCell(this.uuid + "-valid-ray-count");
	}
	pathsToLinearBuffer() {
		return ra(this.paths);
	}
	linearBufferToPaths(e) {
		return ia(e);
	}
	arrivalPressure(e, t, n, r = 1) {
		return U(e, t, n, r, this.temperature);
	}
	async calculateImpulseResponse(e = 100, t = this.frequencies, n = P.sampleRate, r) {
		if (this.sourceIDs.length === 0) throw Error("No sources have been assigned to the raytracer");
		let i = W(this.receiverIDs, this.paths, r), a = this.paths[i], o = a.slice().sort((e, t) => e.time - t.time), s = o, c = o[o.length - 1].time + j, l = Array(t.length).fill(e), u = Q(n * c) * 2, d = [];
		for (let e = 0; e < t.length; e++) d.push(new Float32Array(u));
		if (this.hybrid) {
			console.log("Hybrid Calculation..."), s = ai(a, this.transitionOrder);
			let e = {
				name: "HybridHelperIS",
				roomID: this.roomID,
				sourceIDs: this.sourceIDs,
				surfaceIDs: this.surfaceIDs,
				receiverIDs: this.receiverIDs,
				maxReflectionOrder: this.transitionOrder,
				imageSourcesVisible: !1,
				rayPathsVisible: !1,
				plotOrders: Array.from({ length: this.transitionOrder + 1 }, (e, t) => t),
				frequencies: this.frequencies
			}, r = oi(new ut(e, !0).returnSortedPathsForHybrid(this.c, l, t), this.transitionOrder);
			for (let e = 0; e < r.length; e++) {
				let i = Q(r[e].time * n);
				for (let n = 0; n < t.length; n++) d[n][i] += r[e].pressure[n];
			}
		}
		let f = _.getState().containers[i], p = V(Number(this.stats.numRaysShot?.value) || a.length);
		for (let e = 0; e < s.length; e++) {
			let r = B(z(s[e])), i = s[e].time, a = s[e].arrivalDirection || [
				0,
				0,
				1
			], o = f.getGain(a), c = this.arrivalPressure(l, t, s[e], o).map((e) => e * r * p), u = Q(i * n);
			for (let e = 0; e < t.length; e++) d[e][u] += c[e];
		}
		if (this.lateReverbTailEnabled && this._energyHistogram[i]) {
			let e = M(this._energyHistogram[i], t, this.tailCrossfadeTime, this._histogramBinWidth), { tailSamples: r, tailStartSample: a } = N(e, n), o = Q(this.tailCrossfadeDuration * n);
			d = k(d, r, a, o);
			let s = d.reduce((e, t) => Math.max(e, t.length), 0) * 2;
			for (let e = 0; e < t.length; e++) if (d[e].length < s) {
				let t = new Float32Array(s);
				t.set(d[e]), d[e] = t;
			}
		}
		let m = Z();
		return new Promise((e, t) => {
			m.postMessage({ samples: d }), m.onmessage = (r) => {
				let i = r.data.samples, a = new Float32Array(i[0].length >> 1), o = 0;
				for (let e = 0; e < i.length; e++) for (let t = 0; t < a.length; t++) a[t] += i[e][t], $(a[t]) > o && (o = $(a[t]));
				let s = P.createOfflineContext(1, a.length, n), c = P.createBufferSource(a, s);
				c.connect(s.destination), c.start(), P.renderContextAsync(s).then((t) => e(t)).catch(t).finally(() => m.terminate());
			};
		});
	}
	async calculateAmbisonicImpulseResponse(e = 1, t = 100, n = this.frequencies, r = P.sampleRate, i) {
		if (this.sourceIDs.length === 0) throw Error("No sources have been assigned to the raytracer");
		let a = W(this.receiverIDs, this.paths, i), o = this.paths[a].slice().sort((e, t) => e.time - t.time);
		if (o.length === 0) throw Error("No valid ray paths found");
		let s = o[o.length - 1].time + j;
		if (s <= 0) throw Error("Invalid impulse response duration");
		let c = Array(n.length).fill(t), l = Q(r * s) * 2;
		if (l < 2) throw Error("Impulse response too short to process");
		let u = ot(e), d = [];
		for (let e = 0; e < n.length; e++) {
			d.push([]);
			for (let t = 0; t < u; t++) d[e].push(new Float32Array(l));
		}
		let f = _.getState().containers[a], p = V(Number(this.stats.numRaysShot?.value) || o.length);
		for (let t = 0; t < o.length; t++) {
			let i = o[t], a = B(z(i)), s = i.time, m = i.arrivalDirection || [
				0,
				0,
				1
			], h = f.getGain(m), g = this.arrivalPressure(c, n, i, h).map((e) => e * a * p), _ = Q(s * r);
			if (_ >= l) continue;
			let v = /* @__PURE__ */ new Float32Array(1);
			for (let t = 0; t < n.length; t++) {
				v[0] = g[t];
				let n = ae(v, m[0], m[1], m[2], e, "threejs");
				for (let e = 0; e < u; e++) d[t][e][_] += n[e][0];
			}
		}
		if (this.lateReverbTailEnabled && this._energyHistogram[a]) {
			let e = M(this._energyHistogram[a], n, this.tailCrossfadeTime, this._histogramBinWidth), t = Q(this.tailCrossfadeDuration * r);
			ce(d, e, r, t);
			let i = 0;
			for (let e = 0; e < n.length; e++) for (let t = 0; t < u; t++) d[e][t].length > i && (i = d[e][t].length);
			let o = i * 2;
			for (let e = 0; e < n.length; e++) for (let t = 0; t < u; t++) if (d[e][t].length < o) {
				let n = new Float32Array(o);
				n.set(d[e][t]), d[e][t] = n;
			}
		}
		let m = Z();
		return new Promise((e, t) => {
			let i = async (e) => new Promise((t) => {
				let r = [];
				for (let t = 0; t < n.length; t++) r.push(d[t][e]);
				let i = Z();
				i.postMessage({ samples: r }), i.onmessage = (e) => {
					let n = e.data.samples, r = new Float32Array(n[0].length >> 1);
					for (let e = 0; e < n.length; e++) for (let t = 0; t < r.length; t++) r[t] += n[e][t];
					i.terminate(), t(r);
				};
			});
			Promise.all(Array.from({ length: u }, (e, t) => i(t))).then((n) => {
				let i = 0;
				for (let e of n) for (let t = 0; t < e.length; t++) $(e[t]) > i && (i = $(e[t]));
				if (i > 0) for (let e of n) for (let t = 0; t < e.length; t++) e[t] /= i;
				let a = n[0].length;
				if (a === 0) {
					m.terminate(), t(/* @__PURE__ */ Error("Filtered signal has zero length"));
					return;
				}
				let o = P.createOfflineContext(u, a, r).createBuffer(u, a, r);
				for (let e = 0; e < u; e++) o.copyToChannel(new Float32Array(n[e]), e);
				m.terminate(), e(o);
			}).catch(t);
		});
	}
	ambisonicImpulseResponse;
	ambisonicOrder = 1;
	impulseResponse;
	impulseResponsePlaying = !1;
	async playImpulseResponse(e) {
		let t = await la(this.impulseResponse, () => this.calculateImpulseResponse(void 0, void 0, void 0, e), this.uuid);
		this.impulseResponse = t.impulseResponse;
	}
	downloadImpulses(e, t = 100, n = st(125, 8e3), r = 44100) {
		ca(this.paths, this.receiverIDs, this.sourceIDs, (e, t, n, r) => this.arrivalPressure(e, t, n, r), e, t, n, r);
	}
	async downloadImpulseResponse(e, t = P.sampleRate, n) {
		let r = await ua(this.impulseResponse, () => this.calculateImpulseResponse(void 0, void 0, void 0, n), e, t);
		this.impulseResponse = r.impulseResponse;
	}
	async downloadAmbisonicImpulseResponse(e, t = 1, n) {
		let r = await da(this.ambisonicImpulseResponse, (e) => this.calculateAmbisonicImpulseResponse(e, void 0, void 0, void 0, n), this.ambisonicOrder, t, e);
		this.ambisonicImpulseResponse = r.ambisonicImpulseResponse, this.ambisonicOrder = r.ambisonicOrder;
	}
	async calculateBinauralImpulseResponse(e = 1, t) {
		return this.ambisonicImpulseResponse && this.ambisonicOrder === e || (this.ambisonicImpulseResponse = await this.calculateAmbisonicImpulseResponse(e, void 0, void 0, void 0, t), this.ambisonicOrder = e), this.binauralImpulseResponse = await le({
			ambisonicImpulseResponse: this.ambisonicImpulseResponse,
			order: e,
			hrtfSubjectId: this.hrtfSubjectId,
			headYaw: this.headYaw,
			headPitch: this.headPitch,
			headRoll: this.headRoll
		}), this.binauralImpulseResponse;
	}
	async playBinauralImpulseResponse(e = 1) {
		let t = await eo(this.binauralImpulseResponse, () => this.calculateBinauralImpulseResponse(e), this.uuid);
		this.binauralImpulseResponse = t.binauralImpulseResponse;
	}
	async downloadBinauralImpulseResponse(e, t = 1) {
		let n = await to(this.binauralImpulseResponse, () => this.calculateBinauralImpulseResponse(t), e);
		this.binauralImpulseResponse = n.binauralImpulseResponse;
	}
	async _initGpu() {
		if (!on()) return console.warn("[GPU RT] WebGPU not available in this browser"), !1;
		let e = null;
		try {
			return !await (e = new us()).initialize(this.room, this.receiverIDs, {
				reflectionOrder: this.reflectionOrder,
				frequencies: this.frequencies,
				cachedAirAtt: this._cachedAirAtt,
				rrThreshold: this.rrThreshold
			}, this.gpuBatchSize) || !this._gpuRunning ? (e.dispose(), !1) : (this._gpuRayTracer = e, !0);
		} catch (t) {
			return console.error("[GPU RT] Initialization failed:", t), e && e.dispose(), !1;
		}
	}
	_startGpuMonteCarlo() {
		cancelAnimationFrame(this._rafId), this._rafId = 0, this._gpuRunning = !0, this._lastConvergenceCheck = Date.now();
		let e = Math.min(this.frequencies.length, 7);
		this.frequencies.length > 7 ? (console.warn(`[GPU RT] ${this.frequencies.length} frequency bands exceeds GPU limit of 7; falling back to CPU`), this._gpuRunning = !1, this.startAllMonteCarlo()) : this._initGpu().then((n) => {
			if (!n || !this._gpuRunning) {
				this._gpuRunning && (console.warn("[GPU RT] Falling back to CPU ray tracing"), this._gpuRunning = !1, this.startAllMonteCarlo());
				return;
			}
			let r = this._gpuRayTracer.effectiveBatchSize, i = new Float32Array(r * 16), a = async () => {
				if (this._gpuRunning && this._isRunning && this._gpuRayTracer) try {
					if (!Number.isFinite(this.gpuBatchSize) || this.gpuBatchSize <= 0) {
						console.warn("[GPU RT] Invalid gpuBatchSize, falling back to CPU"), this._gpuRunning = !1, this._disposeGpu(), this.startAllMonteCarlo();
						return;
					}
					let n = Math.min(Math.floor(this.gpuBatchSize), r), o = 0;
					for (let r = 0; r < this.sourceIDs.length && o < n; r++) {
						let a = _.getState().containers[this.sourceIDs[r]], s = a.position, c = a.rotation, l = a.phi, u = a.theta, d = a.directivityHandler, f = this.sourceIDs[r];
						this._directivityRefPressures ||= /* @__PURE__ */ new Map();
						let p = this._directivityRefPressures.get(f);
						if (!p || p.length !== this.frequencies.length) {
							p = Array(this.frequencies.length);
							for (let e = 0; e < this.frequencies.length; e++) p[e] = d.getPressureAtPosition(0, this.frequencies[e], 0, 0);
							this._directivityRefPressures.set(f, p);
						}
						let m = Math.max(1, Math.floor(n / this.sourceIDs.length)), h = new t.Vector3();
						for (let t = 0; t < m && o < n; t++) {
							let t = Math.random() * l, n = Math.random() * u, r = w(t, n);
							h.setFromSphericalCoords(1, r[0], r[1]), h.applyEuler(c);
							let a = o * 16;
							i[a] = s.x, i[a + 1] = s.y, i[a + 2] = s.z, i[a + 3] = h.x, i[a + 4] = h.y, i[a + 5] = h.z, i[a + 6] = t, i[a + 7] = n;
							for (let r = 0; r < e; r++) {
								let e = 1;
								try {
									let i = d.getPressureAtPosition(0, this.frequencies[r], t, n), a = p[r];
									typeof i == "number" && typeof a == "number" && a > 0 && (e = (i / a) ** 2);
								} catch {}
								i[a + 8 + r] = e;
							}
							o++;
						}
					}
					let s = o, c = Math.floor(Math.random() * 0xffffffff), l = await this._gpuRayTracer.traceBatch(i, s, c);
					this.__num_checked_paths += s, this.stats.numRaysShot.value += s;
					let u = Math.max(1, Math.floor(s / Math.max(1, this.sourceIDs.length)));
					for (let e = 0; e < l.length; e++) {
						let { path: t, arrivals: n } = l[e];
						if (!t && n.length === 0) continue;
						let r = Math.min(Math.floor(e / Math.max(1, u)), this.sourceIDs.length - 1), i = this.sourceIDs[r], a = _.getState().containers[i].position;
						t && (t.source = i);
						for (let e of n) e.source = i;
						this._handleTracedPath(t ?? void 0, a, i, n);
					}
					this.flushRayBuffer(), h.needsToRender = !0;
					let d = Date.now();
					if (this.autoStop && d - this._lastConvergenceCheck >= this._convergenceCheckInterval && (this._lastConvergenceCheck = d, this._updateConvergenceMetrics(), this.convergenceMetrics.convergenceRatio < this.convergenceThreshold && this.convergenceMetrics.t30Count >= 3)) {
						this.isRunning = !1;
						return;
					}
					this._gpuRunning && this._isRunning && (this._rafId = requestAnimationFrame(() => {
						a();
					}));
				} catch (e) {
					console.error("[GPU RT] Batch error, falling back to CPU:", e), this._gpuRunning = !1, this._disposeGpu(), this.startAllMonteCarlo();
				}
			};
			this._rafId = requestAnimationFrame(() => {
				a();
			});
		});
	}
	_disposeGpu() {
		this._gpuRayTracer &&= (this._gpuRayTracer.dispose(), null);
	}
	get sources() {
		return this.sourceIDs.length > 0 ? this.sourceIDs.map((e) => _.getState().containers[e]) : [];
	}
	get receivers() {
		return this.receiverIDs.length > 0 && Object.keys(_.getState().containers).length > 0 ? this.receiverIDs.map((e) => _.getState().containers[e].mesh) : [];
	}
	get room() {
		return _.getState().containers[this.roomID];
	}
	get precheck() {
		return this.sourceIDs.length > 0 && this.room !== void 0;
	}
	get indexedPaths() {
		let e = {};
		for (let t in this.paths) {
			e[t] = {};
			for (let n = 0; n < this.paths[t].length; n++) {
				let r = this.paths[t][n].source;
				e[t][r] ? e[t][r].push(this.paths[t][n]) : e[t][r] = [this.paths[t][n]];
			}
		}
		return e;
	}
	get isRunning() {
		return this.running;
	}
	set isRunning(e) {
		e && this.findIDs(), this.running = this.precheck && e, this.running ? this.start() : this.stop();
	}
	get raysVisible() {
		return this._raysVisible;
	}
	set raysVisible(e) {
		e != this._raysVisible && (this._raysVisible = e, this.rays.visible = e), h.needsToRender = !0;
	}
	get pointsVisible() {
		return this._pointsVisible;
	}
	set pointsVisible(e) {
		e != this._pointsVisible && (this._pointsVisible = e, this.hits.visible = e), h.needsToRender = !0;
	}
	get invertedDrawStyle() {
		return this._invertedDrawStyle;
	}
	set invertedDrawStyle(e) {
		this._invertedDrawStyle != e && (this._invertedDrawStyle = e, this.hits.material.uniforms.inverted.value = Number(e), this.hits.material.needsUpdate = !0), h.needsToRender = !0;
	}
	get pointSize() {
		return this._pointSize;
	}
	set pointSize(e) {
		Number.isFinite(e) && e > 0 && (this._pointSize = e, this.hits.material.uniforms.pointScale.value = this._pointSize, this.hits.material.needsUpdate = !0), h.needsToRender = !0;
	}
	get runningWithoutReceivers() {
		return this._runningWithoutReceivers;
	}
	set runningWithoutReceivers(e) {
		this.mapIntersectableObjects(), this._runningWithoutReceivers = e;
	}
};
a("RAYTRACER_CALL_METHOD", d), a("RAYTRACER_SET_PROPERTY", f), a("REMOVE_RAYTRACER", o), a("ADD_RAYTRACER", u(ds)), a("RAYTRACER_CLEAR_RAYS", (e) => void l.getState().solvers[e].clearRays()), a("RAYTRACER_PLAY_IR", (e) => {
	l.getState().solvers[e].playImpulseResponse().catch((e) => {
		window.alert(e.message || "Failed to play impulse response");
	});
}), a("RAYTRACER_DOWNLOAD_IR", (e) => {
	let t = l.getState().solvers[e], n = _.getState().containers, r = `ir-${t.sourceIDs.length > 0 && n[t.sourceIDs[0]]?.name || "source"}-${t.receiverIDs.length > 0 && n[t.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
	t.downloadImpulseResponse(r).catch((e) => {
		window.alert(e.message || "Failed to download impulse response");
	});
}), a("RAYTRACER_DOWNLOAD_IR_OCTAVE", (e) => void l.getState().solvers[e].downloadImpulses(e)), a("RAYTRACER_DOWNLOAD_AMBISONIC_IR", ({ uuid: e, order: t }) => {
	let n = l.getState().solvers[e], r = _.getState().containers, i = `ir-${n.sourceIDs.length > 0 && r[n.sourceIDs[0]]?.name || "source"}-${n.receiverIDs.length > 0 && r[n.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
	n.downloadAmbisonicImpulseResponse(i, t).catch((e) => {
		window.alert(e.message || "Failed to download ambisonic impulse response");
	});
}), a("RAYTRACER_PLAY_BINAURAL_IR", ({ uuid: e, order: t }) => {
	l.getState().solvers[e].playBinauralImpulseResponse(t).catch((e) => {
		window.alert(e.message || "Failed to play binaural impulse response");
	});
}), a("RAYTRACER_DOWNLOAD_BINAURAL_IR", ({ uuid: e, order: t }) => {
	let n = l.getState().solvers[e], r = _.getState().containers, i = `ir-${n.sourceIDs.length > 0 && r[n.sourceIDs[0]]?.name || "source"}-${n.receiverIDs.length > 0 && r[n.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
	n.downloadBinauralImpulseResponse(i, t).catch((e) => {
		window.alert(e.message || "Failed to download binaural impulse response");
	});
});
export { ds as default };

//# sourceMappingURL=raytracer-Pn9Fv4Rd.mjs.map