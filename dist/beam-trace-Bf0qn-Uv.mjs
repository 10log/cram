import { t as e } from "./solver-BKq-7IpL.mjs";
import * as t from "three";
import { S as n, T as r, a as i, b as a, g as o, j as s, l as c, n as l, s as u, t as d } from "./FileSaver.min-Dp5aJw_v.mjs";
import { n as f } from "./room-iJvj8alS.mjs";
import { t as p } from "./renderer-B79dm6PN.mjs";
import { a as m, g as h, i as g } from "./store-Ctd8ger3.mjs";
import { i as _ } from "./convert-KRbtr2Wz.mjs";
import "./acoustics-Dzd4pfVQ.mjs";
import { t as v } from "./sound-speed-B3Kgeb8j.mjs";
import { n as y, r as b, t as x } from "./audio-engine-ChHtSVKs.mjs";
import { a as ee, i as te, n as ne, r as re, t as S } from "./export-playback-DxY4HuEI.mjs";
import { D as C, O as ie, T as ae, _ as oe, b as se, g as ce, h as le, i as ue, n as de, r as w, t as et, v as T, x as tt, y as nt } from "./diffraction-D5PPvT8z.mjs";
import { n as rt, t as it } from "./arrival-pressure-B-_RIgk1.mjs";
import { MeshLineGeometry as at, MeshLineMaterial as ot } from "meshline";
import E from "chroma-js";
// node_modules/beam-trace/dist/core/vector3.js
var D = {
	create(e, t, n) {
		return [
			e,
			t,
			n
		];
	},
	zero() {
		return [
			0,
			0,
			0
		];
	},
	clone(e) {
		return [
			e[0],
			e[1],
			e[2]
		];
	},
	add(e, t) {
		return [
			e[0] + t[0],
			e[1] + t[1],
			e[2] + t[2]
		];
	},
	subtract(e, t) {
		return [
			e[0] - t[0],
			e[1] - t[1],
			e[2] - t[2]
		];
	},
	scale(e, t) {
		return [
			e[0] * t,
			e[1] * t,
			e[2] * t
		];
	},
	negate(e) {
		return [
			-e[0],
			-e[1],
			-e[2]
		];
	},
	dot(e, t) {
		return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
	},
	cross(e, t) {
		return [
			e[1] * t[2] - e[2] * t[1],
			e[2] * t[0] - e[0] * t[2],
			e[0] * t[1] - e[1] * t[0]
		];
	},
	lengthSquared(e) {
		return e[0] * e[0] + e[1] * e[1] + e[2] * e[2];
	},
	length(e) {
		return Math.sqrt(D.lengthSquared(e));
	},
	normalize(e) {
		let t = D.length(e);
		return t < 1e-10 ? [
			0,
			0,
			0
		] : [
			e[0] / t,
			e[1] / t,
			e[2] / t
		];
	},
	lerp(e, t, n) {
		return [
			e[0] + n * (t[0] - e[0]),
			e[1] + n * (t[1] - e[1]),
			e[2] + n * (t[2] - e[2])
		];
	},
	distance(e, t) {
		return D.length(D.subtract(e, t));
	},
	distanceSquared(e, t) {
		return D.lengthSquared(D.subtract(e, t));
	},
	equals(e, t, n = 1e-10) {
		return Math.abs(e[0] - t[0]) < n && Math.abs(e[1] - t[1]) < n && Math.abs(e[2] - t[2]) < n;
	},
	min(e, t) {
		return [
			Math.min(e[0], t[0]),
			Math.min(e[1], t[1]),
			Math.min(e[2], t[2])
		];
	},
	max(e, t) {
		return [
			Math.max(e[0], t[0]),
			Math.max(e[1], t[1]),
			Math.max(e[2], t[2])
		];
	},
	reflect(e, t) {
		let n = 2 * D.dot(e, t);
		return D.subtract(e, D.scale(t, n));
	},
	project(e, t) {
		let n = D.lengthSquared(t);
		if (n < 1e-10) return [
			0,
			0,
			0
		];
		let r = D.dot(e, t) / n;
		return D.scale(t, r);
	},
	reject(e, t) {
		return D.subtract(e, D.project(e, t));
	},
	toString(e, t = 4) {
		return `[${e[0].toFixed(t)}, ${e[1].toFixed(t)}, ${e[2].toFixed(t)}]`;
	}
}, O = {
	fromNormalAndPoint(e, t) {
		let n = D.normalize(e), r = -D.dot(n, t);
		return {
			a: n[0],
			b: n[1],
			c: n[2],
			d: r
		};
	},
	fromPoints(e, t, n) {
		let r = D.subtract(t, e), i = D.subtract(n, e), a = D.normalize(D.cross(r, i));
		return O.fromNormalAndPoint(a, e);
	},
	create(e, t, n, r) {
		return {
			a: e,
			b: t,
			c: n,
			d: r
		};
	},
	normal(e) {
		return [
			e.a,
			e.b,
			e.c
		];
	},
	signedDistance(e, t) {
		return t.a * e[0] + t.b * e[1] + t.c * e[2] + t.d;
	},
	distance(e, t) {
		return Math.abs(O.signedDistance(e, t));
	},
	classifyPoint(e, t, n = 1e-6) {
		let r = O.signedDistance(e, t);
		return r > n ? "front" : r < -n ? "back" : "on";
	},
	isPointInFront(e, t, n = 1e-6) {
		return O.signedDistance(e, t) > n;
	},
	isPointBehind(e, t, n = 1e-6) {
		return O.signedDistance(e, t) < -n;
	},
	isPointOn(e, t, n = 1e-6) {
		return Math.abs(O.signedDistance(e, t)) <= n;
	},
	mirrorPoint(e, t) {
		let n = O.signedDistance(e, t), r = O.normal(t);
		return D.subtract(e, D.scale(r, 2 * n));
	},
	mirrorPlane(e, t) {
		let n = O.normal(e), r;
		r = Math.abs(n[2]) > .5 ? [
			0,
			0,
			-e.d / e.c
		] : Math.abs(n[1]) > .5 ? [
			0,
			-e.d / e.b,
			0
		] : [
			-e.d / e.a,
			0,
			0
		];
		let i = Math.abs(n[0]) < .9 ? [
			1,
			0,
			0
		] : [
			0,
			1,
			0
		], a = D.normalize(D.cross(n, i)), o = D.add(r, a), s = D.cross(n, a), c = D.add(r, s), l = O.mirrorPoint(r, t), u = O.mirrorPoint(o, t), d = O.mirrorPoint(c, t);
		return O.fromPoints(l, u, d);
	},
	flip(e) {
		return {
			a: -e.a,
			b: -e.b,
			c: -e.c,
			d: -e.d
		};
	},
	rayIntersection(e, t, n) {
		let r = O.normal(n), i = D.dot(r, t);
		return Math.abs(i) < 1e-10 ? null : -(D.dot(r, e) + n.d) / i;
	},
	rayIntersectionPoint(e, t, n) {
		let r = O.rayIntersection(e, t, n);
		return r === null ? null : D.add(e, D.scale(t, r));
	},
	projectPoint(e, t) {
		let n = O.signedDistance(e, t), r = O.normal(t);
		return D.subtract(e, D.scale(r, n));
	},
	equals(e, t, n = 1e-6) {
		let r = e.a * t.a + e.b * t.b + e.c * t.c;
		return Math.abs(r - 1) < n ? Math.abs(e.d - t.d) < n : Math.abs(r + 1) < n && Math.abs(e.d + t.d) < n;
	},
	toString(e, t = 4) {
		return `Plane3D(${e.a.toFixed(t)}x + ${e.b.toFixed(t)}y + ${e.c.toFixed(t)}z + ${e.d.toFixed(t)} = 0)`;
	}
}, k = {
	create(e, t) {
		if (e.length < 3) throw Error("Polygon requires at least 3 vertices");
		let n = e.map((e) => D.clone(e));
		return {
			vertices: n,
			plane: O.fromPoints(n[0], n[1], n[2]),
			materialId: t
		};
	},
	createWithPlane(e, t, n) {
		if (e.length < 3) throw Error("Polygon requires at least 3 vertices");
		return {
			vertices: e.map((e) => D.clone(e)),
			plane: t,
			materialId: n
		};
	},
	vertexCount(e) {
		return e.vertices.length;
	},
	centroid(e) {
		let t = [
			0,
			0,
			0
		];
		for (let n of e.vertices) t[0] += n[0], t[1] += n[1], t[2] += n[2];
		let n = e.vertices.length;
		return [
			t[0] / n,
			t[1] / n,
			t[2] / n
		];
	},
	area(e) {
		if (e.vertices.length < 3) return 0;
		let t = [
			0,
			0,
			0
		], n = e.vertices[0];
		for (let r = 1; r < e.vertices.length - 1; r++) {
			let i = e.vertices[r], a = e.vertices[r + 1], o = D.cross(D.subtract(i, n), D.subtract(a, n));
			t = D.add(t, o);
		}
		return .5 * D.length(t);
	},
	normal(e) {
		return O.normal(e.plane);
	},
	edges(e) {
		let t = [];
		for (let n = 0; n < e.vertices.length; n++) {
			let r = (n + 1) % e.vertices.length;
			t.push([e.vertices[n], e.vertices[r]]);
		}
		return t;
	},
	classify(e, t, n = 1e-6) {
		let r = 0, i = 0;
		for (let a of e.vertices) {
			let e = O.classifyPoint(a, t, n);
			e === "front" ? r++ : e === "back" && i++;
		}
		return r > 0 && i > 0 ? "spanning" : r > 0 ? "front" : i > 0 ? "back" : "coplanar";
	},
	containsPoint(e, t, n = 1e-6) {
		let r = O.normal(e.plane), i = e.vertices.length;
		for (let a = 0; a < i; a++) {
			let o = e.vertices[a], s = e.vertices[(a + 1) % i], c = D.subtract(s, o), l = D.subtract(t, o), u = D.cross(c, l);
			if (D.dot(u, r) < -n) return !1;
		}
		return !0;
	},
	rayIntersection(e, t, n, r = 1e-4) {
		let i = O.rayIntersection(e, t, n.plane);
		if (i === null || i < 0) return null;
		let a = D.add(e, D.scale(t, i));
		return k.containsPoint(n, a, r) ? {
			t: i,
			point: a
		} : null;
	},
	boundingBox(e) {
		let t = [
			1e400,
			1e400,
			1e400
		], n = [
			-1e400,
			-1e400,
			-1e400
		];
		for (let r of e.vertices) t[0] = Math.min(t[0], r[0]), t[1] = Math.min(t[1], r[1]), t[2] = Math.min(t[2], r[2]), n[0] = Math.max(n[0], r[0]), n[1] = Math.max(n[1], r[1]), n[2] = Math.max(n[2], r[2]);
		return {
			min: t,
			max: n
		};
	},
	isDegenerate(e, t = 1e-10) {
		return e.vertices.length < 3 || k.area(e) < t;
	},
	flip(e) {
		return {
			vertices: [...e.vertices].reverse(),
			plane: O.flip(e.plane),
			materialId: e.materialId
		};
	},
	clone(e) {
		return {
			vertices: e.vertices.map((e) => D.clone(e)),
			plane: { ...e.plane },
			materialId: e.materialId
		};
	},
	toString(e) {
		let t = e.vertices.map((e) => D.toString(e, 2)).join(", ");
		return `Polygon3D(${e.vertices.length} vertices: [${t}])`;
	}
};
// node_modules/beam-trace/dist/geometry/polygon-split.js
function st(e, t, n = 1e-4) {
	let r = k.classify(e, t, n);
	if (r === "front" || r === "coplanar") return {
		front: e,
		back: null
	};
	if (r === "back") return {
		front: null,
		back: e
	};
	let i = [], a = [], o = e.vertices.length;
	for (let r = 0; r < o; r++) {
		let s = e.vertices[r], c = e.vertices[(r + 1) % o], l = O.signedDistance(s, t), u = O.signedDistance(c, t), d = l > n ? "front" : l < -n ? "back" : "on", f = u > n ? "front" : u < -n ? "back" : "on";
		if (d === "front" ? i.push(s) : (d === "back" || i.push(s), a.push(s)), d === "front" && f === "back" || d === "back" && f === "front") {
			let e = l / (l - u), t = D.lerp(s, c, e);
			i.push(t), a.push(t);
		}
	}
	return {
		front: i.length >= 3 ? k.createWithPlane(i, e.plane, e.materialId) : null,
		back: a.length >= 3 ? k.createWithPlane(a, e.plane, e.materialId) : null
	};
}
// node_modules/beam-trace/dist/geometry/clipping3d.js
function ct(e, t, n = 1e-4) {
	let r = e.vertices, i = [];
	if (r.length < 3) return null;
	for (let e = 0; e < r.length; e++) {
		let a = r[e], o = r[(e + 1) % r.length], s = O.signedDistance(a, t), c = O.signedDistance(o, t), l = s >= -n, u = c >= -n;
		if (l && i.push(a), l && !u || !l && u) {
			let e = s / (s - c), t = D.lerp(a, o, Math.max(0, Math.min(1, e)));
			i.push(t);
		}
	}
	return i.length < 3 ? null : k.createWithPlane(i, e.plane, e.materialId);
}
function A(e, t, n = 1e-4) {
	let r = e;
	for (let e of t) {
		if (!r) return null;
		r = ct(r, e, n);
	}
	return r;
}
function j(e, t, n = 1e-4) {
	for (let r of t) {
		let t = !0;
		for (let i of e.vertices) if (O.signedDistance(i, r) >= -n) {
			t = !1;
			break;
		}
		if (t) return !0;
	}
	return !1;
}
// node_modules/beam-trace/dist/structures/bsp3d.js
function M(e) {
	return e.length === 0 ? null : N(e.map((e, t) => ({
		polygon: e,
		originalId: t
	})));
}
function N(e) {
	if (e.length === 0) return null;
	let t = lt(e), n = e[t], r = n.polygon.plane, i = [], a = [];
	for (let n = 0; n < e.length; n++) {
		if (n === t) continue;
		let o = e[n], { front: s, back: c } = st(o.polygon, r);
		s && i.push({
			polygon: s,
			originalId: o.originalId
		}), c && a.push({
			polygon: c,
			originalId: o.originalId
		});
	}
	return {
		plane: r,
		polygon: n.polygon,
		polygonId: n.originalId,
		front: N(i),
		back: N(a)
	};
}
function lt(e) {
	if (e.length <= 3) return 0;
	let t = 0, n = 1e400, r = Math.min(e.length, 10), i = Math.max(1, Math.floor(e.length / r));
	for (let r = 0; r < e.length; r += i) {
		let i = e[r].polygon.plane, a = 0, o = 0, s = 0;
		for (let t = 0; t < e.length; t++) {
			if (r === t) continue;
			let n = k.classify(e[t].polygon, i);
			n === "front" ? a++ : n === "back" ? o++ : n === "spanning" && (a++, o++, s++);
		}
		let c = s * 8 + Math.abs(a - o);
		c < n && (n = c, t = r);
	}
	return t;
}
function P(e, t, n, r = 0, i = 1e400, a = -1) {
	if (!n) return null;
	let o = O.signedDistance(e, n.plane), s = O.normal(n.plane), c = D.dot(s, t), l, u;
	o >= 0 ? (l = n.front, u = n.back) : (l = n.back, u = n.front);
	let d = null;
	Math.abs(c) > 1e-10 && (d = -o / c);
	let f = null;
	if (d === null || d < r) {
		if (!(f = P(e, t, l, r, i, a)) && n.polygonId !== a) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f ||= P(e, t, u, r, i, a);
	} else if (d > i) {
		if (!(f = P(e, t, l, r, i, a)) && n.polygonId !== a) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f ||= P(e, t, u, r, i, a);
	} else {
		if (!(f = P(e, t, l, r, d, a)) && n.polygonId !== a) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f ||= P(e, t, u, d, i, a);
	}
	return f;
}
var F = 0;
function I(e, t, n, r, i, a) {
	if (!n) return null;
	"  ".repeat(F);
	let o = O.signedDistance(e, n.plane), s = O.normal(n.plane), c = D.dot(s, t), l, u;
	o >= 0 ? (l = n.front, u = n.back) : (l = n.back, u = n.front);
	let d = null;
	Math.abs(c) > 1e-10 && (d = -o / c);
	let f = null;
	if (d === null || d < r) {
		if (F++, f = I(e, t, l, r, i, a), F--, !f && !a.has(n.polygonId)) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f || (F++, f = I(e, t, u, r, i, a), F--);
	} else if (d > i) {
		if (F++, f = I(e, t, l, r, i, a), F--, !f && !a.has(n.polygonId)) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f || (F++, f = I(e, t, u, r, i, a), F--);
	} else {
		if (F++, f = I(e, t, l, r, d, a), F--, !f && !a.has(n.polygonId)) {
			let a = k.rayIntersection(e, t, n.polygon);
			a && a.t >= r && a.t <= i && (f = {
				t: a.t,
				point: a.point,
				polygonId: n.polygonId,
				polygon: n.polygon
			});
		}
		f || (F++, f = I(e, t, u, d, i, a), F--);
	}
	return f;
}
// node_modules/beam-trace/dist/structures/beam3d.js
function L(e, t) {
	let n = [], r = k.edges(t), i = k.centroid(t);
	for (let [t, a] of r) {
		let r = O.fromPoints(e, t, a);
		O.signedDistance(i, r) < 0 && (r = O.flip(r)), n.push(r);
	}
	let a = t.plane;
	return O.signedDistance(e, a) > 0 && (a = O.flip(a)), n.push(a), n;
}
function R(e, t) {
	return O.mirrorPoint(e, t.plane);
}
function z(e, t) {
	let n = k.centroid(e), r = D.subtract(t, n), i = O.normal(e.plane);
	return D.dot(i, r) > 0;
}
// node_modules/beam-trace/dist/structures/beamtree3d.js
var ut = 1e-6;
function dt(e, t, n) {
	let r = {
		id: -1,
		parent: null,
		virtualSource: D.clone(e),
		children: []
	};
	if (n >= 1) for (let i = 0; i < t.length; i++) {
		let a = t[i];
		if (!z(a, e)) continue;
		let o = R(e, a), s = L(o, a), c = {
			id: i,
			parent: r,
			virtualSource: o,
			aperture: k.clone(a),
			boundaryPlanes: s,
			children: []
		};
		r.children.push(c), n > 1 && B(c, t, 2, n);
	}
	let i = [];
	return V(r, i), {
		root: r,
		leafNodes: i,
		polygons: t,
		maxReflectionOrder: n
	};
}
function B(e, t, n, r) {
	if (!(n > r) && e.boundaryPlanes && e.aperture) for (let i = 0; i < t.length; i++) {
		if (i === e.id) continue;
		let a = t[i];
		if (j(a, e.boundaryPlanes) || !z(a, e.virtualSource)) continue;
		let o = A(a, e.boundaryPlanes);
		if (!o || k.area(o) < ut) continue;
		let s = R(e.virtualSource, a), c = L(s, o), l = {
			id: i,
			parent: e,
			virtualSource: s,
			aperture: o,
			boundaryPlanes: c,
			children: []
		};
		e.children.push(l), n < r && B(l, t, n + 1, r);
	}
}
function V(e, t) {
	e.children.length === 0 && e.id !== -1 && t.push(e);
	for (let n of e.children) V(n, t);
}
function en(e) {
	H(e.root);
}
function H(e) {
	e.failPlane = void 0, e.failPlaneType = void 0;
	for (let t of e.children) H(t);
}
// node_modules/beam-trace/dist/optimization/failplane3d.js
function tn(e, t, n) {
	if (!t.aperture || !t.boundaryPlanes) return null;
	let r = n[t.id].plane;
	if (O.signedDistance(t.virtualSource, r) < 0 && (r = O.flip(r)), O.signedDistance(e, r) < 0) return {
		plane: r,
		type: "polygon",
		nodeDepth: U(t)
	};
	let i = t.boundaryPlanes.length - 1;
	for (let n = 0; n < t.boundaryPlanes.length; n++) {
		let r = t.boundaryPlanes[n];
		if (O.signedDistance(e, r) < 0) return {
			plane: r,
			type: n < i ? "edge" : "aperture",
			nodeDepth: U(t)
		};
	}
	return null;
}
function U(e) {
	let t = 0, n = e;
	for (; n && n.id !== -1;) t++, n = n.parent;
	return t;
}
function nn(e, t) {
	return O.signedDistance(e, t) < 0;
}
function rn(e, t = 16) {
	let n = [];
	for (let r = 0; r < e.length; r += t) n.push({
		id: n.length,
		nodes: e.slice(r, Math.min(r + t, e.length)),
		skipSphere: null
	});
	return n;
}
function an(e, t) {
	return t.skipSphere ? function(e, t) {
		return D.distance(e, t.center) < t.radius;
	}(e, t.skipSphere) ? "inside" : "outside" : "none";
}
function on(e, t) {
	let n = 1e400;
	for (let r of t) {
		if (!r.failPlane) return null;
		let t = Math.abs(O.signedDistance(e, r.failPlane));
		n = Math.min(n, t);
	}
	return n === 1e400 || n <= 1e-10 ? null : {
		center: D.clone(e),
		radius: n
	};
}
function W(e) {
	e.skipSphere = null;
}
function sn(e) {
	for (let t of e.nodes) t.failPlane = void 0, t.failPlaneType = void 0;
}
// node_modules/beam-trace/dist/solver/solver3d.js
var cn = class {
	constructor(e, t, n = {}) {
		let r = n.maxReflectionOrder ?? 5, i = n.bucketSize ?? 16;
		this.polygons = e, this.sourcePosition = D.clone(t), this.epsilon = n.epsilon ?? 1e-4, this.bspRoot = M(e), this.beamTree = dt(t, e, r), this.buckets = rn(this.beamTree.leafNodes, i), this.metrics = this.createEmptyMetrics(), this.metrics.totalLeafNodes = this.beamTree.leafNodes.length, this.metrics.bucketsTotal = this.buckets.length;
	}
	getPaths(e) {
		this.resetMetrics();
		let t = [], n = this.validateDirectPath(e);
		n && t.push(n);
		let r = this.findIntermediatePaths(e, this.beamTree.root);
		t.push(...r);
		for (let n of this.buckets) {
			let r = an(e, n);
			if (r === "inside") {
				this.metrics.bucketsSkipped++;
				continue;
			}
			r === "outside" && (W(n), sn(n)), this.metrics.bucketsChecked++;
			let i = !0, a = !0;
			for (let r of n.nodes) {
				if (r.failPlane && nn(e, r.failPlane)) {
					this.metrics.failPlaneCacheHits++;
					continue;
				}
				r.failPlane && (r.failPlane = void 0, r.failPlaneType = void 0, this.metrics.failPlaneCacheMisses++);
				let n = this.validatePath(e, r);
				n.valid && n.path ? (t.push(n.path), i = !1, a = !1) : r.failPlane || (a = !1);
			}
			i && a && n.nodes.length > 0 && (n.skipSphere = on(e, n.nodes), n.skipSphere && this.metrics.skipSphereCount++);
		}
		return this.metrics.validPathCount = t.length, t;
	}
	getDetailedPaths(e) {
		return this.getPaths(e).map((e) => er(e, this.polygons));
	}
	validateDirectPath(e) {
		let t = D.subtract(this.sourcePosition, e), n = D.length(t), r = D.normalize(t);
		this.metrics.raycastCount++;
		let i = P(e, r, this.bspRoot, 0, n, -1);
		return i && i.t < n - this.epsilon ? null : [{
			position: D.clone(e),
			polygonId: null
		}, {
			position: D.clone(this.sourcePosition),
			polygonId: null
		}];
	}
	findIntermediatePaths(e, t) {
		let n = [];
		for (let r of t.children) r.children.length > 0 && n.push(...this.findIntermediatePaths(e, r));
		if (t.id !== -1 && t.aperture) {
			let r = this.traverseBeam(e, t);
			r && n.push(r);
		}
		return n;
	}
	traverseBeam(e, t, n = !1) {
		let r = [{
			position: D.clone(e),
			polygonId: null
		}], i = [], a = t;
		for (; a && a.id !== -1;) i.unshift(a.id), a = a.parent;
		n && (console.log(`[traverseBeam] Exploring beam with polygonPath: [${i.join(", ")}]`), console.log(`  Listener: [${e[0].toFixed(3)}, ${e[1].toFixed(3)}, ${e[2].toFixed(3)}]`), console.log(`  Virtual source: [${t.virtualSource[0].toFixed(3)}, ${t.virtualSource[1].toFixed(3)}, ${t.virtualSource[2].toFixed(3)}]`));
		let o = e, s = t, c = /* @__PURE__ */ new Set(), l = 0;
		for (; s && s.id !== -1;) {
			let e = this.polygons[s.id], t = s.virtualSource, i = D.normalize(D.subtract(t, o)), a = k.rayIntersection(o, i, e);
			if (!a) return n && console.log(`  [Segment ${l}] FAIL: No intersection with polygon ${s.id}`), null;
			n && (console.log(`  [Segment ${l}] Ray from [${o[0].toFixed(3)}, ${o[1].toFixed(3)}, ${o[2].toFixed(3)}]`), console.log(`    Direction: [${i[0].toFixed(3)}, ${i[1].toFixed(3)}, ${i[2].toFixed(3)}]`), console.log(`    Hit polygon ${s.id} at t=${a.t.toFixed(3)}, point=[${a.point[0].toFixed(3)}, ${a.point[1].toFixed(3)}, ${a.point[2].toFixed(3)}]`)), c.add(s.id), this.metrics.raycastCount++;
			let u = I(o, i, this.bspRoot, this.epsilon, a.t - this.epsilon, c);
			if (u) return n && (console.log(`    OCCLUDED by polygon ${u.polygonId} at t=${u.t.toFixed(3)}, point=[${u.point[0].toFixed(3)}, ${u.point[1].toFixed(3)}, ${u.point[2].toFixed(3)}]`), console.log(`    ignoreIds: [${Array.from(c).join(", ")}]`)), null;
			n && console.log(`    OK - no occlusion (ignoreIds: [${Array.from(c).join(", ")}])`), r.push({
				position: D.clone(a.point),
				polygonId: s.id
			}), o = a.point, s = s.parent, l++;
		}
		if (s) {
			let e = D.normalize(D.subtract(s.virtualSource, o)), t = D.distance(s.virtualSource, o);
			if (n) {
				console.log(`  [Final segment] Ray from [${o[0].toFixed(3)}, ${o[1].toFixed(3)}, ${o[2].toFixed(3)}]`), console.log(`    To source: [${s.virtualSource[0].toFixed(3)}, ${s.virtualSource[1].toFixed(3)}, ${s.virtualSource[2].toFixed(3)}]`), console.log(`    Direction: [${e[0].toFixed(3)}, ${e[1].toFixed(3)}, ${e[2].toFixed(3)}]`), console.log(`    Distance: ${t.toFixed(3)}`), console.log(`    tMin: ${this.epsilon}, tMax: ${(t - this.epsilon).toFixed(6)}`), console.log(`    ignoreIds: [${Array.from(c).join(", ")}]`);
				let n = o, r = s.virtualSource;
				if (n[1] < 5.575 && r[1] > 5.575 || n[1] > 5.575 && r[1] < 5.575) {
					let t = (5.575 - n[1]) / (r[1] - n[1]), i = n[0] + t * (r[0] - n[0]), a = n[2] + t * (r[2] - n[2]);
					if (console.log(`    CROSSING y=5.575 at t=${t.toFixed(3)}, x=${i.toFixed(3)}, z=${a.toFixed(3)}`), console.log("    back1 spans: x=[6.215, 12.43], z=[0, 4.877]"), i >= 6.215 && i <= 12.43 && a >= 0 && a <= 4.877) {
						console.log("    *** SHOULD HIT back1 (polygons 3, 4) ***"), console.log("    Direct polygon intersection test:");
						for (let t of [3, 4]) {
							let n = this.polygons[t], r = k.rayIntersection(o, e, n);
							r ? console.log(`      Polygon ${t}: HIT at t=${r.t.toFixed(3)}, point=[${r.point[0].toFixed(3)}, ${r.point[1].toFixed(3)}, ${r.point[2].toFixed(3)}]`) : (console.log(`      Polygon ${t}: NO HIT`), console.log(`        Vertices: ${n.vertices.map((e) => `[${e[0].toFixed(2)}, ${e[1].toFixed(2)}, ${e[2].toFixed(2)}]`).join(", ")}`));
						}
					}
				}
			}
			this.metrics.raycastCount++;
			let i = this.epsilon, a = t - this.epsilon, l = I(o, e, this.bspRoot, i, a, c);
			if (l) return n && console.log(`    OCCLUDED by polygon ${l.polygonId} at t=${l.t.toFixed(3)}, point=[${l.point[0].toFixed(3)}, ${l.point[1].toFixed(3)}, ${l.point[2].toFixed(3)}]`), null;
			n && console.log("    OK - path valid!"), r.push({
				position: D.clone(s.virtualSource),
				polygonId: null
			});
		}
		return r;
	}
	validatePath(e, t) {
		let n = this.traverseBeam(e, t);
		if (n) return {
			valid: !0,
			path: n
		};
		let r = tn(e, t, this.polygons);
		return r && (t.failPlane = r.plane, t.failPlaneType = r.type), {
			valid: !1,
			path: null
		};
	}
	getMetrics() {
		return { ...this.metrics };
	}
	debugBeamPath(e, t) {
		console.log("=== DEBUG BEAM PATH ==="), console.log(`Listener: [${e[0].toFixed(3)}, ${e[1].toFixed(3)}, ${e[2].toFixed(3)}]`), console.log(`Polygon path: [${t.join(", ")}]`), console.log(`Source: [${this.sourcePosition[0].toFixed(3)}, ${this.sourcePosition[1].toFixed(3)}, ${this.sourcePosition[2].toFixed(3)}]`);
		let n = (e, t, r) => {
			if (r === t.length) return e;
			for (let i of e.children) if (i.id === t[r]) return n(i, t, r + 1);
			return null;
		}, r = n(this.beamTree.root, t, 0);
		if (!r) {
			console.log("ERROR: Could not find beam node for this polygon path");
			return;
		}
		console.log(`Found beam node with virtual source: [${r.virtualSource[0].toFixed(3)}, ${r.virtualSource[1].toFixed(3)}, ${r.virtualSource[2].toFixed(3)}]`);
		let i = this.traverseBeam(e, r, !0);
		if (i) {
			console.log("PATH VALID - returned path:");
			for (let e = 0; e < i.length; e++) {
				let t = i[e];
				console.log(`  [${e}] pos=[${t.position[0].toFixed(3)}, ${t.position[1].toFixed(3)}, ${t.position[2].toFixed(3)}], polygonId=${t.polygonId}`);
			}
		} else console.log("PATH INVALID");
		console.log("=== END DEBUG ===");
	}
	clearCache() {
		en(this.beamTree);
		for (let e of this.buckets) W(e);
	}
	getLeafNodeCount() {
		return this.beamTree.leafNodes.length;
	}
	getMaxReflectionOrder() {
		return this.beamTree.maxReflectionOrder;
	}
	getSourcePosition() {
		return D.clone(this.sourcePosition);
	}
	getBeamsForVisualization(e) {
		let t = [], n = e ?? this.beamTree.maxReflectionOrder, r = (e, i, a) => {
			if (i > n) return;
			let o = e.id === -1 ? a : [...a, e.id];
			e.id !== -1 && e.aperture && t.push({
				virtualSource: D.clone(e.virtualSource),
				apertureVertices: e.aperture.vertices.map((e) => D.clone(e)),
				reflectionOrder: i,
				polygonId: e.id,
				polygonPath: o
			});
			for (let t of e.children) r(t, i + 1, o);
		};
		return r(this.beamTree.root, 0, []), t;
	}
	createEmptyMetrics() {
		return {
			totalLeafNodes: 0,
			bucketsTotal: 0,
			bucketsSkipped: 0,
			bucketsChecked: 0,
			failPlaneCacheHits: 0,
			failPlaneCacheMisses: 0,
			raycastCount: 0,
			skipSphereCount: 0,
			validPathCount: 0
		};
	}
	resetMetrics() {
		let e = this.metrics.totalLeafNodes, t = this.metrics.bucketsTotal;
		this.metrics = this.createEmptyMetrics(), this.metrics.totalLeafNodes = e, this.metrics.bucketsTotal = t;
	}
};
function G(e) {
	let t = 0;
	for (let n = 1; n < e.length; n++) t += D.distance(e[n - 1].position, e[n].position);
	return t;
}
function ln(e, t = 343) {
	return G(e) / t;
}
var K = .05;
function un(e, t) {
	let n = Math.abs(D.dot(D.negate(e), t));
	return Math.acos(Math.max(-1, Math.min(1, n)));
}
function dn(e, t) {
	let n = O.normal(e.plane);
	return D.dot(t, n) > 0 ? D.negate(n) : D.clone(n);
}
function er(e, t) {
	if (e.length < 2) throw Error("Path must have at least 2 points (listener and source)");
	let n = D.clone(e[0].position), r = D.clone(e[e.length - 1].position), i = [], a = [], o = 0;
	for (let n = 0; n < e.length - 1; n++) {
		let r = e[n].position, s = e[n + 1].position, c = D.distance(r, s);
		a.push({
			startPoint: D.clone(r),
			endPoint: D.clone(s),
			length: c,
			segmentIndex: n
		});
		let l = e[n + 1].polygonId;
		if (l !== null) {
			let a = t[l], s = e[n + 1].position, u = D.normalize(D.subtract(s, r)), d = e[n + 2]?.position, f;
			f = d ? D.normalize(D.subtract(d, s)) : D.reflect(u, O.normal(a.plane));
			let p = dn(a, u), m = un(u, p), h = m;
			o += c;
			let g = Math.abs(m - Math.PI / 2) < K;
			i.push({
				polygon: a,
				polygonId: l,
				hitPoint: D.clone(s),
				incidenceAngle: m,
				reflectionAngle: h,
				incomingDirection: u,
				outgoingDirection: f,
				surfaceNormal: p,
				reflectionOrder: i.length + 1,
				cumulativeDistance: o,
				incomingSegmentLength: c,
				isGrazing: g
			});
		} else o += c;
	}
	return {
		listenerPosition: n,
		sourcePosition: r,
		totalPathLength: o,
		reflectionCount: i.length,
		reflections: i,
		segments: a,
		simplePath: e
	};
}
// node_modules/beam-trace/dist/beamtrace3d.js
var tr = class {
	constructor(e) {
		this.position = D.clone(e);
	}
}, nr = class {
	constructor(e, t, n) {
		this.source = t, this.solver = new cn(e, t.position, n);
	}
	getPaths(e) {
		let t = Array.isArray(e) ? e : e.position;
		return this.solver.getPaths(t);
	}
	getDetailedPaths(e) {
		let t = Array.isArray(e) ? e : e.position;
		return this.solver.getDetailedPaths(t);
	}
	getMetrics() {
		return this.solver.getMetrics();
	}
	clearCache() {
		this.solver.clearCache();
	}
	getLeafNodeCount() {
		return this.solver.getLeafNodeCount();
	}
	getMaxReflectionOrder() {
		return this.solver.getMaxReflectionOrder();
	}
	getBeamsForVisualization(e) {
		return this.solver.getBeamsForVisualization(e);
	}
	debugBeamPath(e, t) {
		let n = Array.isArray(e) ? e : e.position;
		this.solver.debugBeamPath(n, t);
	}
}, rr = {
	name: "Beam Tracer",
	uuid: "",
	roomID: "",
	sourceIDs: [],
	receiverIDs: [],
	maxReflectionOrder: 3,
	visualizationMode: "rays",
	showAllBeams: !1,
	visibleOrders: [
		0,
		1,
		2,
		3
	],
	frequencies: [
		125,
		250,
		500,
		1e3,
		2e3,
		4e3,
		8e3
	],
	levelTimeProgression: "",
	impulseResponseResult: "",
	hrtfSubjectId: "D1",
	headYaw: 0,
	headPitch: 0,
	headRoll: 0,
	edgeDiffractionEnabled: !1,
	lateReverbTailEnabled: !1,
	tailCrossfadeTime: 0,
	tailCrossfadeDuration: .05
}, ir = /* @__PURE__ */ s(d()), q = () => new Worker(new URL(
	/* @vite-ignore */
	"/assets/filter.worker-BqU3-Dw-.js",
	"" + import.meta.url
));
function J(e, t) {
	if (!e) return 1;
	let n = t.arrivalDirection;
	return e.getGain([
		n.x,
		n.y,
		n.z
	]);
}
async function ar(e) {
	let { validPaths: t, frequencies: n, receiver: r, arrivalPressure: i, lateReverbTailEnabled: a, energyHistogram: o, tailCrossfadeTime: s, tailCrossfadeDuration: c, updateResult: l } = e;
	if (t.length === 0) throw Error("No paths calculated yet. Run calculate() first.");
	let u = x.sampleRate, d = Array(n.length).fill(100), f = t[t.length - 1].arrivalTime + .05, p = Math.floor(u * f) * 2, m = [];
	for (let e = 0; e < n.length; e++) m.push(new Float32Array(p));
	for (let e of t) {
		let t = Math.random() > .5 ? 1 : -1, a = i(d, e, J(r, e)), o = Math.floor(e.arrivalTime * u);
		for (let e = 0; e < n.length; e++) o < m[e].length && (m[e][o] += a[e] * t);
	}
	let h = m;
	if (a && o) {
		let e = T(o, n, s, C), { tailSamples: t, tailStartSample: r } = nt(e, u), i = Math.floor(c * u);
		h = oe(m, t, r, i);
	}
	let g = q();
	return new Promise((e, t) => {
		g.postMessage({ samples: h }), g.onmessage = (n) => {
			let r = n.data.samples, i = new Float32Array(r[0].length >> 1), a = 0;
			for (let e = 0; e < r.length; e++) for (let t = 0; t < i.length; t++) i[t] += r[e][t], Math.abs(i[t]) > a && (a = Math.abs(i[t]));
			let o = y(i), s = x.createOfflineContext(1, i.length, u), c = x.createBufferSource(o, s);
			c.connect(s.destination), c.start(), x.renderContextAsync(s).then((t) => {
				l(t, u), e(t);
			}).catch(t).finally(() => g.terminate());
		}, g.onerror = (e) => {
			g.terminate(), t(e);
		};
	});
}
function or(e) {
	let { ir: t, sampleRate: n, sourceIDs: r, receiverIDs: i, impulseResponseResult: o, solverUuid: s } = e, c = h.getState().containers, l = r.length > 0 && c[r[0]]?.name || "source", u = i.length > 0 && c[i[0]]?.name || "receiver", d = t.getChannelData(0), f = [], p = Math.max(1, Math.floor(d.length / 2e3));
	for (let e = 0; e < d.length; e += p) f.push({
		time: e / n,
		amplitude: d[e]
	});
	console.log(`BeamTraceSolver: Updating IR result with ${f.length} samples, duration: ${(d.length / n).toFixed(3)}s`);
	let m = {
		kind: g.ImpulseResponse,
		data: f,
		info: {
			sampleRate: n,
			sourceName: l,
			receiverName: u,
			sourceId: r[0] || "",
			receiverId: i[0] || ""
		},
		name: `IR: ${l} → ${u}`,
		uuid: o,
		from: s
	};
	a("UPDATE_RESULT", {
		uuid: o,
		result: m
	});
}
async function sr(e) {
	let { validPaths: t, frequencies: n, receiver: r, arrivalPressure: i, lateReverbTailEnabled: a, energyHistogram: o, tailCrossfadeTime: s, tailCrossfadeDuration: c, order: l } = e;
	if (t.length === 0) throw Error("No paths calculated yet. Run calculate() first.");
	let u = x.sampleRate, d = Array(n.length).fill(100), f = t[t.length - 1].arrivalTime + .05;
	if (f <= 0) throw Error("Invalid impulse response duration");
	let p = Math.floor(u * f) * 2;
	if (p < 2) throw Error("Impulse response too short to process");
	let m = tt(l), h = [];
	for (let e = 0; e < n.length; e++) {
		h.push([]);
		for (let t = 0; t < m; t++) h[e].push(new Float32Array(p));
	}
	for (let e of t) {
		let t = Math.random() > .5 ? 1 : -1, a = i(d, e, J(r, e)), o = Math.floor(e.arrivalTime * u);
		if (o >= p) continue;
		let s = /* @__PURE__ */ new Float32Array(1), c = e.arrivalDirection;
		for (let e = 0; e < n.length; e++) {
			s[0] = a[e] * t;
			let n = se(s, c.x, c.y, c.z, l, "threejs");
			for (let t = 0; t < m; t++) h[e][t][o] += n[t][0];
		}
	}
	if (a && o) {
		let e = T(o, n, s, C), t = Math.floor(c * u);
		ce(h, e, u, t);
	}
	let g = async (e) => new Promise((t) => {
		let r = [];
		for (let t = 0; t < n.length; t++) r.push(h[t][e]);
		let i = q();
		i.postMessage({ samples: r }), i.onmessage = (e) => {
			let n = e.data.samples, r = new Float32Array(n[0].length >> 1);
			for (let e = 0; e < n.length; e++) for (let t = 0; t < r.length; t++) r[t] += n[e][t];
			i.terminate(), t(r);
		};
	}), _ = await Promise.all(Array.from({ length: m }, (e, t) => g(t))), v = 0;
	for (let e of _) for (let t = 0; t < e.length; t++) Math.abs(e[t]) > v && (v = Math.abs(e[t]));
	if (v > 0) for (let e of _) for (let t = 0; t < e.length; t++) e[t] /= v;
	let y = _[0].length;
	if (y === 0) throw Error("Filtered signal has zero length");
	let b = x.createOfflineContext(m, y, u).createBuffer(m, y, u);
	for (let e = 0; e < m; e++) b.copyToChannel(new Float32Array(_[e]), e);
	return b;
}
async function cr(e) {
	return le(e);
}
function lr(e) {
	let { validPaths: t, frequencies: n, receiver: r, arrivalPressure: i, filename: a } = e, o = e.sampleRate ?? x.sampleRate;
	if (t.length === 0) throw Error("No paths calculated yet. Run calculate() first.");
	let s = Array(n.length).fill(100), c = [...t].sort((e, t) => e.arrivalTime - t.arrivalTime), l = c[c.length - 1].arrivalTime + .05, u = Math.floor(o * l), d = [];
	for (let e = 0; e < n.length; e++) d.push(new Float32Array(u));
	for (let e of c) {
		let t = Math.random() > .5 ? 1 : -1, a = i(s, e, J(r, e)), c = Math.floor(e.arrivalTime * o);
		for (let e = 0; e < n.length; e++) c < d[e].length && (d[e][c] += a[e] * t);
	}
	for (let e = 0; e < n.length; e++) {
		let t = b([y(d[e])], {
			sampleRate: o,
			bitDepth: 32
		});
		ir.default.saveAs(t, `${n[e]}_${a}.wav`);
	}
}
// src/compute/beam-trace/results.ts
function ur(e) {
	let { validPaths: t, frequencies: n, receiver: r, arrivalPressure: i } = e, a = n.length, o = [];
	for (let e = 0; e < a; e++) o.push(new Float32Array(ie));
	let s = Array(a).fill(100);
	for (let e of t) {
		let t = Math.floor(e.arrivalTime / C);
		if (t < 0 || t >= 1e4) continue;
		let n = i(s, e, J(r, e));
		for (let e = 0; e < a; e++) o[e][t] += n[e] * n[e];
	}
	return o;
}
function dr(e) {
	let { validPaths: t, levelTimeProgressionId: n, plotFrequency: r, maxReflectionOrder: i, solverUuid: o, receiver: s, arrivalPressure: c } = e;
	if (t.length === 0) return;
	let l = [...t].sort((e, t) => e.arrivalTime - t.arrivalTime), u = { ...m.getState().results[n] };
	u.data = [], u.info = {
		...u.info,
		maxOrder: i,
		frequency: [r]
	};
	for (let e = 0; e < l.length; e++) {
		let t = l[e], n = J(s, t), r = c(u.info.initialSPL, t, n), i = _(r);
		u.data.push({
			time: t.arrivalTime,
			pressure: i,
			arrival: e + 1,
			order: t.order,
			uuid: `${o}-path-${e}`
		});
	}
	a("UPDATE_RESULT", {
		uuid: n,
		result: u
	});
}
function ei(e) {
	let { validPaths: t, frequencies: n, sourceId: r, receiverId: i, receiver: a, arrivalPressure: o } = e, s = Array(n.length).fill(100), c = [...t].sort((e, t) => e.arrivalTime - t.arrivalTime), l = [];
	for (let e of c) {
		let t = o(s, e, J(a, e));
		l.push({
			time: e.arrivalTime,
			bounces: e.order,
			level: _(t)
		});
	}
	let u = { [i]: { [r]: {
		freqs: n,
		response: l
	} } };
	return ae(u, 256) ?? u;
}
// src/compute/beam-trace/quick-estimate.ts
function ti(e, t, n = 500) {
	if (e._quickEstimateInterval !== null && (window.clearInterval(e._quickEstimateInterval), e._quickEstimateInterval = null), !t || !e.room) return;
	let r = [];
	if (e.room.surfaces.traverse((e) => {
		e.isMesh && r.push(e);
	}), r.length === 0) return;
	e.quickEstimateResults = [], e.estimatedT30 = null;
	let i = 0;
	e._quickEstimateInterval = window.setInterval(() => {
		for (let a = 0; a < 10 && i < n; a++, i++) e.quickEstimateResults.push(ue(e._raycaster, r, t.position, t.initialIntensity, e.frequencies, e.temperature));
		if (i >= n) {
			window.clearInterval(e._quickEstimateInterval), e._quickEstimateInterval = null;
			let t = e.frequencies.length, n = Array(t).fill(0), r = Array(t).fill(0);
			for (let i of e.quickEstimateResults) for (let e = 0; e < t; e++) i.rt60s[e] > 0 && (n[e] += i.rt60s[e], r[e]++);
			for (let e = 0; e < t; e++) n[e] = r[e] > 0 ? n[e] / r[e] : 0;
			e.estimatedT30 = n, a("BEAMTRACE_QUICK_ESTIMATE_COMPLETE", e.uuid);
		}
	}, 5);
}
// src/compute/beam-trace/paths.ts
function ni(e, n, r) {
	let i = e.map((e) => new t.Vector3(e.position[0], e.position[1], e.position[2])), a = G(e), o = ln(e, r), s = e.filter((e) => e.polygonId !== null).length, c = e.map((e) => e.polygonId), l;
	if (i.length >= 2) {
		let [e, n, r] = w(i[0], i[1]);
		l = new t.Vector3(e, n, r);
	} else l = new t.Vector3(0, 0, 1);
	let u = n?.reflections.map((e) => ({
		polygonId: e.polygonId,
		hitPoint: new t.Vector3(e.hitPoint[0], e.hitPoint[1], e.hitPoint[2]),
		incidenceAngle: e.incidenceAngle,
		surfaceNormal: new t.Vector3(e.surfaceNormal[0], e.surfaceNormal[1], e.surfaceNormal[2]),
		isGrazing: e.isGrazing
	}));
	return {
		points: i,
		order: s,
		length: a,
		arrivalTime: o,
		polygonIds: c,
		arrivalDirection: l,
		reflections: u
	};
}
// src/compute/beam-trace/tree-signature.ts
function ri(e) {
	return [
		e.sourceId,
		e.roomID,
		String(e.maxOrder),
		String(e.surfaceCount),
		e.sourceX.toFixed(6),
		e.sourceY.toFixed(6),
		e.sourceZ.toFixed(6),
		e.surfaceWorlds.map((e) => e.toFixed(6)).join(",")
	].join("|");
}
// src/compute/beam-trace/geometry.ts
function ii(e) {
	let n = [], r = e.geometry, i = r.getAttribute("position");
	if (!i) return n;
	e.updateMatrixWorld(!0);
	let a = e.matrixWorld, o = r.getIndex(), s = i.array, c = (e, r, i) => {
		let o = new t.Vector3(s[e * 3], s[e * 3 + 1], s[e * 3 + 2]).applyMatrix4(a), c = new t.Vector3(s[r * 3], s[r * 3 + 1], s[r * 3 + 2]).applyMatrix4(a), l = new t.Vector3(s[i * 3], s[i * 3 + 1], s[i * 3 + 2]).applyMatrix4(a), u = [
			[
				o.x,
				o.y,
				o.z
			],
			[
				c.x,
				c.y,
				c.z
			],
			[
				l.x,
				l.y,
				l.z
			]
		];
		n.push(k.create(u));
	};
	if (o) {
		let e = o.array;
		for (let t = 0; t < e.length; t += 3) c(e[t], e[t + 1], e[t + 2]);
	} else {
		let e = i.count;
		for (let t = 0; t < e; t += 3) c(t, t + 1, t + 2);
	}
	return n;
}
function ai(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	return e && e.allSurfaces.forEach((e) => {
		let i = ii(e), a = t.length;
		i.forEach((n, i) => {
			r.set(a + i, e), t.push(n);
		}), n.set(e.uuid, i.map((e, t) => a + t));
	}), {
		polygons: t,
		surfaceToPolygonIndex: n,
		polygonToSurface: r
	};
}
function oi(e) {
	let { source: t, room: n, roomID: r, maxOrder: i } = e;
	if (!t || !n) return null;
	let a = n.allSurfaces, o = [];
	for (let e of a) {
		e.updateMatrixWorld(!0);
		let t = e.matrixWorld.elements;
		for (let e = 0; e < 16; e++) o.push(t[e]);
	}
	return ri({
		sourceId: t.uuid,
		sourceX: t.position.x,
		sourceY: t.position.y,
		sourceZ: t.position.z,
		roomID: r,
		maxOrder: i,
		surfaceCount: a.length,
		surfaceWorlds: o
	});
}
// src/compute/beam-trace/diffraction.ts
function si(e) {
	let { room: n, sourceId: r, receiverId: i, frequencies: a, speedOfSound: o, temperature: s, containers: c, raycaster: l } = e, u = de(n.allSurfaces);
	if (u.edges.length === 0) return {
		paths: [],
		edgeGraph: u
	};
	let d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), p = c[r];
	if (p) {
		d.set(r, [
			p.position.x,
			p.position.y,
			p.position.z
		]);
		let e = p.directivityHandler;
		if (e) {
			let t = Array(a.length);
			for (let n = 0; n < a.length; n++) t[n] = e.getPressureAtPosition(0, a[n], 0, 0);
			f.set(r, {
				handler: e,
				refPressures: t,
				quaternion: p.quaternion.clone()
			});
		}
	}
	let m = /* @__PURE__ */ new Map(), h = c[i];
	h && m.set(i, [
		h.position.x,
		h.position.y,
		h.position.z
	]);
	let g = [];
	n.surfaces.traverse((e) => {
		e.kind && e.kind === "surface" && g.push(e.mesh);
	});
	let _ = et(u, d, m, a, o, s, l, g), v = [];
	for (let e of _) {
		let n = f.get(e.sourceId);
		if (n) {
			let r = d.get(e.sourceId), i = new t.Vector3(e.diffractionPoint[0] - r[0], e.diffractionPoint[1] - r[1], e.diffractionPoint[2] - r[2]), o = rt(n.handler, n.refPressures, n.quaternion, i, a);
			for (let t = 0; t < a.length; t++) e.bandEnergy[t] *= o[t];
		}
		let r = m.get(e.receiverId), i = {
			x: e.diffractionPoint[0],
			y: e.diffractionPoint[1],
			z: e.diffractionPoint[2]
		}, o = {
			x: r[0],
			y: r[1],
			z: r[2]
		}, [s, c, l] = w(o, i), u = new t.Vector3(s, c, l), p = d.get(e.sourceId), h = new t.Vector3(r[0], r[1], r[2]), g = new t.Vector3(e.diffractionPoint[0], e.diffractionPoint[1], e.diffractionPoint[2]), _ = new t.Vector3(p[0], p[1], p[2]);
		v.push({
			points: [
				h,
				g,
				_
			],
			order: 0,
			length: e.totalDistance,
			arrivalTime: e.time,
			polygonIds: [
				null,
				null,
				null
			],
			arrivalDirection: u,
			reflections: [],
			bandEnergy: e.bandEnergy
		});
	}
	return {
		paths: v,
		edgeGraph: u
	};
}
// src/compute/beam-trace/visualization.ts
var ci = E.scale(["#ff8a0b", "#000080"]).mode("lch");
function Y(e, t) {
	let n = t + 1, r = ci.colors(n), i = Math.min(e, n - 1), a = E(r[i]);
	return parseInt(a.hex().slice(1), 16);
}
function li() {
	let e = new at();
	e.setPoints(/* @__PURE__ */ new Float32Array());
	let n = new ot({
		lineWidth: .1,
		color: 0xff0000,
		sizeAttenuation: 1,
		resolution: new t.Vector2(1, 1)
	});
	return new t.Mesh(e, n);
}
function ui(e) {
	if (e instanceof t.Mesh || e instanceof t.Line) {
		e.geometry?.dispose();
		let n = e.material;
		if (Array.isArray(n)) for (let e of n) e instanceof t.Material && e.dispose();
		else n instanceof t.Material && n.dispose();
	}
}
function X(e) {
	for (; e.children.length > 0;) {
		let t = e.children[0];
		e.remove(t), ui(t);
	}
}
function Z(e) {
	p.markup.clearLines(), p.markup.clearPoints(), X(e);
}
function di(e, t) {
	let n = e.polygonPath;
	if (!n || n.length === 0) return !1;
	let r = e.reflectionOrder;
	for (let e of t) {
		if (e.order !== r) continue;
		let t = !0;
		for (let i = 0; i < n.length; i++) {
			let a = r - i;
			if (e.polygonIds[a] !== n[i]) {
				t = !1;
				break;
			}
		}
		if (t) return !0;
	}
	return !1;
}
function ea(e) {
	let { validPaths: n, visibleOrders: r, maxReflectionOrder: i, virtualSourcesGroup: a, lastMetrics: o } = e, s = n.filter((e) => r.includes(e.order));
	s.forEach((e) => {
		let t = Y(e.order, i), n = [
			(t >> 16 & 255) / 255,
			(t >> 8 & 255) / 255,
			(t & 255) / 255
		];
		for (let t = 0; t < e.points.length - 1; t++) {
			let r = e.points[t], i = e.points[t + 1];
			p.markup.addLine([
				r.x,
				r.y,
				r.z
			], [
				i.x,
				i.y,
				i.z
			], n, n);
		}
	}), s.forEach((e) => {
		if (e.bandEnergy && e.points.length === 3) {
			let n = e.points[1], r = Y(e.order, i), o = new t.SphereGeometry(.06, 8, 8), s = new t.MeshBasicMaterial({ color: r }), c = new t.Mesh(o, s);
			c.position.copy(n), a.add(c);
		}
	});
	let c = p.markup.getUsageStats();
	o && (o.bufferUsage = c), c.overflowWarning ? console.error(`⚠️ Path buffer overflow! Lines: ${c.linesUsed}/${c.linesCapacity}. Reduce reflection order.`) : c.linesPercent > 80 && console.warn(`Buffer usage high: Lines ${c.linesPercent.toFixed(1)}%`);
}
function ta(e) {
	if (!e.btSolver) return;
	X(e.virtualSourcesGroup), e.virtualSourceMap.clear(), e.selectedVirtualSource = null;
	let n = e.validPaths;
	e.btSolver.getBeamsForVisualization(e.maxReflectionOrder).forEach((r) => {
		if (!e.visibleOrders.includes(r.reflectionOrder)) return;
		let i = di(r, n);
		if (!i && !e.showAllBeams) return;
		let a = Math.max(.05, .1 - r.reflectionOrder * .01), o = Y(r.reflectionOrder, e.maxReflectionOrder), s = o;
		if (!i) {
			let e = (o >> 16 & 255) * .4 + 76.8, t = (o >> 8 & 255) * .4 + 76.8, n = (o & 255) * .4 + 76.8;
			s = Math.round(e) << 16 | Math.round(t) << 8 | Math.round(n);
		}
		let c = new t.Vector3(r.virtualSource[0], r.virtualSource[1], r.virtualSource[2]), l = new t.SphereGeometry(a, 12, 12), u = new t.MeshStandardMaterial({
			color: s,
			transparent: !i,
			opacity: i ? 1 : .4,
			roughness: .6,
			metalness: .1
		}), d = new t.Mesh(l, u);
		d.position.copy(c), e.virtualSourcesGroup.add(d), i && e.virtualSourceMap.set(d, {
			...r,
			polygonPath: r.polygonPath || []
		});
		let f = r.apertureVertices;
		if (f && f.length >= 3) {
			let n = f.map((e) => new t.Vector3(e[0], e[1], e[2])), r = new t.BufferGeometry(), a = new Float32Array(n.length * 3);
			for (let e = 0; e < n.length; e++) a[e * 3] = n[e].x, a[e * 3 + 1] = n[e].y, a[e * 3 + 2] = n[e].z;
			r.setAttribute("position", new t.BufferAttribute(a, 3));
			let o = [];
			for (let e = 1; e < n.length - 1; e++) o.push(0, e, e + 1);
			r.setIndex(o), r.computeVertexNormals();
			let l = new t.MeshBasicMaterial({
				color: s,
				side: t.DoubleSide,
				transparent: !0,
				opacity: i ? .2 : .08,
				depthWrite: !1
			});
			e.virtualSourcesGroup.add(new t.Mesh(r, l));
			let u = new t.BufferGeometry().setFromPoints(n), d = new t.LineBasicMaterial({
				color: s,
				transparent: !0,
				opacity: i ? .5 : .2
			});
			e.virtualSourcesGroup.add(new t.LineLoop(u, d));
			let p = [];
			for (let e of n) p.push(c.clone(), e);
			let m = new t.BufferGeometry().setFromPoints(p), h = new t.LineBasicMaterial({
				color: s,
				transparent: !0,
				opacity: i ? .35 : .12
			});
			e.virtualSourcesGroup.add(new t.LineSegments(m, h));
		}
	}), p.needsToRender = !0;
}
function na(e) {
	let { beam: n, validPaths: r, maxReflectionOrder: i, receiver: a, selectedPath: o, selectedBeamsGroup: s } = e;
	o.geometry.setPoints(/* @__PURE__ */ new Float32Array()), X(s);
	let c = Y(n.reflectionOrder, i), l = new t.Vector3(n.virtualSource[0], n.virtualSource[1], n.virtualSource[2]);
	if (!a) return;
	let u = a.position.clone(), d = new t.LineDashedMaterial({
		color: c,
		transparent: !0,
		opacity: .4,
		dashSize: .3,
		gapSize: .15
	}), f = new t.BufferGeometry().setFromPoints([l, u]), m = new t.Line(f, d);
	m.computeLineDistances(), s.add(m);
	let h = new t.SphereGeometry(.18, 16, 16), g = new t.MeshBasicMaterial({
		color: c,
		transparent: !0,
		opacity: .4
	}), _ = new t.Mesh(h, g);
	_.position.copy(l), s.add(_);
	let v = n.polygonPath;
	if (!v || v.length === 0) return;
	let y = n.reflectionOrder;
	for (let e of r) {
		if (e.order !== y) continue;
		let n = !0;
		for (let t = 0; t < v.length; t++) {
			let r = y - t;
			if (e.polygonIds[r] !== v[t]) {
				n = !1;
				break;
			}
		}
		if (n) {
			let n = e.points, r = e.order;
			for (let e = 0; e < n.length - 1; e++) {
				let a = n[e], o = n[e + 1], c = a.distanceTo(o), l = new t.Vector3().addVectors(a, o).multiplyScalar(.5), u = r - e, d = u === 0 ? 0xffffff : Y(u, i), f = new t.CylinderGeometry(.025, .025, c, 8), p = new t.MeshBasicMaterial({ color: d }), m = new t.Mesh(f, p);
				m.position.copy(l);
				let h = new t.Vector3().subVectors(o, a).normalize(), g = new t.Quaternion();
				g.setFromUnitVectors(new t.Vector3(0, 1, 0), h), m.setRotationFromQuaternion(g), s.add(m);
			}
			for (let n = 1; n < e.points.length - 1; n++) {
				let a = Y(r - n + 1, i), o = new t.SphereGeometry(.08, 12, 12), c = new t.MeshBasicMaterial({ color: a }), l = new t.Mesh(o, c);
				l.position.copy(e.points[n]), s.add(l);
			}
			p.needsToRender = !0;
			return;
		}
	}
	p.needsToRender = !0;
}
function ra(e) {
	let { pathIndex: n, validPaths: r, maxReflectionOrder: i, btSolver: a, receiver: o, selectedPath: s, selectedBeamsGroup: c } = e, l = [...r].sort((e, t) => e.arrivalTime - t.arrivalTime);
	if (n < 0 || n >= l.length) {
		console.warn("BeamTraceSolver: Path index out of bounds:", n);
		return;
	}
	let u = l[n];
	s.geometry.setPoints(/* @__PURE__ */ new Float32Array()), X(c);
	let d = Y(u.order, i), f = new t.LineBasicMaterial({
		color: d,
		linewidth: 2,
		transparent: !1
	});
	for (let e = 0; e < u.points.length - 1; e++) {
		let n = new t.BufferGeometry().setFromPoints([u.points[e], u.points[e + 1]]);
		c.add(new t.Line(n, f));
	}
	if (a && o) {
		let e = a.getBeamsForVisualization(i), n = u.polygonIds[u.order];
		if (n !== null) {
			let r = e.find((e) => e.polygonId === n && e.reflectionOrder === u.order);
			if (r) {
				let e = new t.LineDashedMaterial({
					color: d,
					linewidth: 1,
					dashSize: .3,
					gapSize: .15,
					transparent: !0,
					opacity: .7
				}), n = new t.Vector3(r.virtualSource[0], r.virtualSource[1], r.virtualSource[2]), i = new t.BufferGeometry().setFromPoints([n, o.position.clone()]), a = new t.Line(i, e);
				a.computeLineDistances(), c.add(a);
			}
		}
	}
	console.log(`BeamTraceSolver: Highlighting path ${n} with order ${u.order}, arrival time ${u.arrivalTime.toFixed(4)}s`), p.needsToRender = !0;
}
function ia(e) {
	switch (Z(e.virtualSourcesGroup), e.mode) {
		case "rays":
			e.validPaths.length > 0 && e.drawPathsFn();
			break;
		case "beams":
			e.btSolver && e.drawBeamsFn();
			break;
		case "both": e.validPaths.length > 0 && e.drawPathsFn(), e.btSolver && e.drawBeamsFn();
	}
	p.needsToRender = !0;
}
function Q(e) {
	let t = p.renderer.domElement;
	e.clickHandler &&= (t.removeEventListener("click", e.clickHandler), null), e.hoverHandler && (t.removeEventListener("mousemove", e.hoverHandler), e.hoverHandler = null, t.style.cursor = "default");
}
function aa(e) {
	Q(e);
	let n = p.renderer.domElement, r = (e) => {
		let r = n.getBoundingClientRect();
		return new t.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
	};
	e.hoverHandler = (i) => {
		if (e.virtualSourceMap.size === 0) {
			n.style.cursor = "default";
			return;
		}
		let a = r(i), o = new t.Raycaster();
		o.setFromCamera(a, p.camera);
		let s = o.intersectObjects(Array.from(e.virtualSourceMap.keys()));
		n.style.cursor = s.length > 0 ? "pointer" : "default";
	}, e.clickHandler = (n) => {
		if (n.button !== 0 || e.virtualSourceMap.size === 0) return;
		let i = r(n), a = new t.Raycaster();
		a.setFromCamera(i, p.camera);
		let o = a.intersectObjects(Array.from(e.virtualSourceMap.keys()));
		if (o.length > 0) {
			let t = o[0].object, n = e.virtualSourceMap.get(t);
			n && (e.selectedVirtualSource === t ? (e.selectedVirtualSource = null, e.onDeselect()) : (e.selectedVirtualSource = t, e.onSelectBeam(n)));
		}
	}, n.addEventListener("click", e.clickHandler), n.addEventListener("mousemove", e.hoverHandler);
}
// src/compute/beam-trace/index.ts
var $ = class extends e {
	roomID;
	sourceIDs;
	receiverIDs;
	maxReflectionOrder;
	frequencies;
	levelTimeProgression;
	impulseResponseResult;
	_visualizationMode;
	_showAllBeams;
	_visibleOrders;
	_plotFrequency;
	_plotOrders;
	btSolver = null;
	polygons = [];
	surfaceToPolygonIndex = /* @__PURE__ */ new Map();
	polygonToSurface = /* @__PURE__ */ new Map();
	edgeDiffractionEnabled;
	_edgeGraph = null;
	_raycaster = new t.Raycaster();
	lateReverbTailEnabled;
	tailCrossfadeTime;
	tailCrossfadeDuration;
	_energyHistogram = null;
	hrtfSubjectId;
	headYaw;
	headPitch;
	headRoll;
	binauralImpulseResponse;
	binauralPlaying = !1;
	validPaths = [];
	impulseResponse;
	impulseResponsePlaying = !1;
	responseByIntensity;
	quickEstimateResults = [];
	estimatedT30 = null;
	_quickEstimateInterval = null;
	lastMetrics = null;
	virtualSourcesGroup;
	virtualSourceMap = /* @__PURE__ */ new Map();
	selectedVirtualSource = null;
	clickHandler = null;
	hoverHandler = null;
	selectedPath;
	selectedBeamsGroup;
	_lastTreeSignature = null;
	constructor(e = {}) {
		super(e);
		let n = {
			...rr,
			...e
		};
		if (this.kind = "beam-trace", this.uuid = n.uuid || r(), this.name = n.name, this.roomID = n.roomID, this.sourceIDs = n.sourceIDs, this.receiverIDs = n.receiverIDs, this.maxReflectionOrder = n.maxReflectionOrder, this.frequencies = n.frequencies, this.hrtfSubjectId = n.hrtfSubjectId, this.headYaw = n.headYaw, this.headPitch = n.headPitch, this.headRoll = n.headRoll, this.edgeDiffractionEnabled = n.edgeDiffractionEnabled, this.lateReverbTailEnabled = n.lateReverbTailEnabled, this.tailCrossfadeTime = n.tailCrossfadeTime, this.tailCrossfadeDuration = n.tailCrossfadeDuration, this._visualizationMode = n.visualizationMode, this._showAllBeams = n.showAllBeams, this._visibleOrders = n.visibleOrders.length > 0 ? n.visibleOrders : Array.from({ length: n.maxReflectionOrder + 1 }, (e, t) => t), this._plotFrequency = 1e3, this._plotOrders = Array.from({ length: n.maxReflectionOrder + 1 }, (e, t) => t), this.levelTimeProgression = n.levelTimeProgression || r(), this.impulseResponseResult = n.impulseResponseResult || r(), !this.roomID) {
			let e = f();
			e.length > 0 && (this.roomID = e[0].uuid);
		}
		a("ADD_RESULT", {
			kind: g.LevelTimeProgression,
			data: [],
			info: {
				initialSPL: [100],
				frequency: [this._plotFrequency],
				maxOrder: this.maxReflectionOrder
			},
			name: `LTP - ${this.name}`,
			uuid: this.levelTimeProgression,
			from: this.uuid
		}), a("ADD_RESULT", {
			kind: g.ImpulseResponse,
			data: [],
			info: {
				sampleRate: 44100,
				sourceName: "",
				receiverName: "",
				sourceId: this.sourceIDs[0] || "",
				receiverId: this.receiverIDs[0] || ""
			},
			name: `IR - ${this.name}`,
			uuid: this.impulseResponseResult,
			from: this.uuid
		}), this.selectedPath = li(), p.markup.add(this.selectedPath), this.selectedBeamsGroup = new t.Group(), this.selectedBeamsGroup.name = "selected-beams-highlight", p.markup.add(this.selectedBeamsGroup), this.virtualSourcesGroup = new t.Group(), this.virtualSourcesGroup.name = "virtual-sources", p.markup.add(this.virtualSourcesGroup);
	}
	get temperature() {
		return this.room?.temperature ?? 20;
	}
	get c() {
		return v(this.temperature);
	}
	save() {
		return {
			...o([
				"name",
				"kind",
				"uuid",
				"autoCalculate",
				"roomID",
				"sourceIDs",
				"receiverIDs",
				"maxReflectionOrder",
				"frequencies",
				"levelTimeProgression",
				"impulseResponseResult",
				"hrtfSubjectId",
				"headYaw",
				"headPitch",
				"headRoll",
				"edgeDiffractionEnabled",
				"lateReverbTailEnabled",
				"tailCrossfadeTime",
				"tailCrossfadeDuration"
			], this),
			visualizationMode: this._visualizationMode,
			showAllBeams: this._showAllBeams,
			visibleOrders: this._visibleOrders
		};
	}
	restore(e) {
		return this.name = e.name, this.uuid = e.uuid, this.autoCalculate = e.autoCalculate ?? !1, this.roomID = e.roomID, this.sourceIDs = e.sourceIDs, this.receiverIDs = e.receiverIDs, this.maxReflectionOrder = e.maxReflectionOrder, this._visualizationMode = e.visualizationMode || "rays", this._showAllBeams = e.showAllBeams ?? !1, this._visibleOrders = e.visibleOrders ?? Array.from({ length: this.maxReflectionOrder + 1 }, (e, t) => t), this.frequencies = e.frequencies, this.levelTimeProgression = e.levelTimeProgression || r(), this.impulseResponseResult = e.impulseResponseResult || r(), this.hrtfSubjectId = e.hrtfSubjectId ?? "D1", this.headYaw = e.headYaw ?? 0, this.headPitch = e.headPitch ?? 0, this.headRoll = e.headRoll ?? 0, this.edgeDiffractionEnabled = e.edgeDiffractionEnabled ?? !1, this.lateReverbTailEnabled = e.lateReverbTailEnabled ?? !1, this.tailCrossfadeTime = e.tailCrossfadeTime ?? 0, this.tailCrossfadeDuration = e.tailCrossfadeDuration ?? .05, this;
	}
	dispose() {
		this.reset(), this.removeClickHandler(), p.markup.remove(this.selectedPath), p.markup.remove(this.selectedBeamsGroup), p.markup.remove(this.virtualSourcesGroup), this.selectedPath.geometry?.dispose();
		let e = this.selectedPath.material;
		if (e instanceof t.Material) e.dispose();
		else if (Array.isArray(e)) for (let n of e) n instanceof t.Material && n.dispose();
		a("REMOVE_RESULT", this.levelTimeProgression), a("REMOVE_RESULT", this.impulseResponseResult);
	}
	clickHost() {
		let e = {
			virtualSourceMap: this.virtualSourceMap,
			clickHandler: this.clickHandler,
			hoverHandler: this.hoverHandler,
			onSelectBeam: (e) => this.highlightVirtualSourcePath(e),
			onDeselect: () => this.clearSelectedBeams(),
			selectedVirtualSource: null
		};
		return Object.defineProperty(e, "selectedVirtualSource", {
			get: () => this.selectedVirtualSource,
			set: (e) => {
				this.selectedVirtualSource = e;
			},
			enumerable: !0,
			configurable: !0
		}), e;
	}
	setupClickHandler() {
		let e = this.clickHost();
		aa(e), this.clickHandler = e.clickHandler, this.hoverHandler = e.hoverHandler;
	}
	removeClickHandler() {
		let e = this.clickHost();
		Q(e), this.clickHandler = e.clickHandler, this.hoverHandler = e.hoverHandler;
	}
	highlightVirtualSourcePath(e) {
		let t = this.receiverIDs.length === 0 ? void 0 : h.getState().containers[this.receiverIDs[0]];
		na({
			beam: e,
			validPaths: this.validPaths,
			maxReflectionOrder: this.maxReflectionOrder,
			receiver: t,
			selectedPath: this.selectedPath,
			selectedBeamsGroup: this.selectedBeamsGroup
		});
	}
	extractPolygons() {
		let e = ai(this.room);
		return this.polygons = e.polygons, this.surfaceToPolygonIndex = e.surfaceToPolygonIndex, this.polygonToSurface = e.polygonToSurface, e.polygons;
	}
	currentTreeSignature() {
		return this.sourceIDs.length === 0 ? null : oi({
			source: h.getState().containers[this.sourceIDs[0]],
			room: this.room,
			roomID: this.roomID,
			maxOrder: this.maxReflectionOrder
		});
	}
	needsBeamTreeRebuild() {
		if (!this.btSolver) return !0;
		let e = this.currentTreeSignature();
		return e === null || e !== this._lastTreeSignature;
	}
	buildSolver() {
		if (this.sourceIDs.length === 0) {
			console.warn("BeamTraceSolver: No source selected");
			return;
		}
		let e = h.getState().containers[this.sourceIDs[0]];
		if (!e) {
			console.warn("BeamTraceSolver: Source not found");
			return;
		}
		if (this.polygons = this.extractPolygons(), this.polygons.length === 0) {
			console.warn("BeamTraceSolver: No polygons extracted from room");
			return;
		}
		let t = [
			e.position.x,
			e.position.y,
			e.position.z
		];
		this.btSolver = new nr(this.polygons, new tr(t), { maxReflectionOrder: this.maxReflectionOrder }), this._lastTreeSignature = this.currentTreeSignature(), console.log(`BeamTraceSolver: Built with ${this.polygons.length} polygons, max order ${this.maxReflectionOrder}`);
	}
	calculate() {
		if (this.sourceIDs.length === 0 || this.receiverIDs.length === 0) {
			console.warn("BeamTraceSolver: Need at least one source and one receiver");
			return;
		}
		this.sourceIDs.length > 1 && console.warn(`BeamTraceSolver: ${this.sourceIDs.length} sources selected; using only the first (${this.sourceIDs[0]})`), this.receiverIDs.length > 1 && console.warn(`BeamTraceSolver: ${this.receiverIDs.length} receivers selected; using only the first (${this.receiverIDs[0]})`);
		let e = this.receiverIDs[0];
		if (this.needsBeamTreeRebuild() ? this.buildSolver() : this.btSolver && (this.btSolver.clearCache(), console.log("BeamTraceSolver: Reusing beam tree (listener-only change)")), !this.btSolver) {
			console.warn("BeamTraceSolver: Solver not built");
			return;
		}
		this.validPaths = [], this.clearVisualization();
		let t = h.getState().containers[e];
		if (!t) {
			console.warn("BeamTraceSolver: Receiver not found");
			return;
		}
		let n = [
			t.position.x,
			t.position.y,
			t.position.z
		], r = this.btSolver.getPaths(n);
		this.lastMetrics = this.btSolver.getMetrics();
		let i = this.btSolver.getDetailedPaths(n);
		switch (r.forEach((e, t) => {
			let n = t < i.length ? i[t] : void 0;
			this.validPaths.push(this.convertPath(e, n));
		}), this.edgeDiffractionEnabled && this.room && this._computeDiffractionPaths(), this.validPaths.sort((e, t) => e.arrivalTime - t.arrivalTime), this.lateReverbTailEnabled && this.validPaths.length > 0 && this._buildEnergyHistogram(), this._visualizationMode) {
			case "rays":
				this.drawPaths();
				break;
			case "beams":
				this.drawBeams();
				break;
			case "both": this.drawPaths(), this.drawBeams();
		}
		this.calculateLTP(), this.calculateResponseByIntensity(), console.log(`BeamTraceSolver: Found ${this.validPaths.length} valid paths`), this.lastMetrics && (console.log(`  Raycasts: ${this.lastMetrics.raycastCount}`), console.log(`  Cache hits: ${this.lastMetrics.failPlaneCacheHits}`), console.log(`  Buckets skipped: ${this.lastMetrics.bucketsSkipped}`)), p.needsToRender = !0;
	}
	convertPath(e, t) {
		return ni(e, t, this.c);
	}
	calculateLTP() {
		let e = this.receiverIDs.length > 0 ? h.getState().containers[this.receiverIDs[0]] : null;
		dr({
			validPaths: this.validPaths,
			levelTimeProgressionId: this.levelTimeProgression,
			plotFrequency: this._plotFrequency,
			maxReflectionOrder: this.maxReflectionOrder,
			solverUuid: this.uuid,
			receiver: e,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n)
		});
	}
	clearLevelTimeProgressionData() {
		let e = { ...m.getState().results[this.levelTimeProgression] };
		e.data = [], a("UPDATE_RESULT", {
			uuid: this.levelTimeProgression,
			result: e
		});
	}
	set plotFrequency(e) {
		this._plotFrequency = e, this.calculateLTP();
	}
	get plotFrequency() {
		return this._plotFrequency;
	}
	get plotOrders() {
		return this._plotOrders;
	}
	set plotOrders(e) {
		this._plotOrders = e;
	}
	toggleRayPathHighlight(e) {
		let t = e.match(/-path-(\d+)$/);
		t ? this.highlightPathByIndex(parseInt(t[1], 10)) : console.warn("BeamTraceSolver: Invalid path UUID format:", e);
	}
	clearVisualization() {
		Z(this.virtualSourcesGroup), this.virtualSourceMap.clear(), this.selectedVirtualSource = null;
	}
	drawPaths() {
		ea({
			validPaths: this.validPaths,
			visibleOrders: this._visibleOrders,
			maxReflectionOrder: this.maxReflectionOrder,
			virtualSourcesGroup: this.virtualSourcesGroup,
			lastMetrics: this.lastMetrics
		});
	}
	drawBeams() {
		let e = {
			btSolver: this.btSolver,
			validPaths: this.validPaths,
			visibleOrders: this._visibleOrders,
			maxReflectionOrder: this.maxReflectionOrder,
			showAllBeams: this._showAllBeams,
			virtualSourcesGroup: this.virtualSourcesGroup,
			virtualSourceMap: this.virtualSourceMap,
			selectedVirtualSource: this.selectedVirtualSource
		};
		ta(e), this.selectedVirtualSource = e.selectedVirtualSource, this.setupClickHandler(), p.needsToRender = !0;
	}
	_computeDiffractionPaths() {
		if (!this.room) return;
		let e = si({
			room: this.room,
			sourceId: this.sourceIDs[0],
			receiverId: this.receiverIDs[0],
			frequencies: this.frequencies,
			speedOfSound: this.c,
			temperature: this.temperature,
			containers: h.getState().containers,
			raycaster: this._raycaster
		});
		this._edgeGraph = e.edgeGraph, this.validPaths.push(...e.paths), e.paths.length > 0 && console.log(`BeamTraceSolver: Found ${e.paths.length} diffraction paths`);
	}
	_buildEnergyHistogram() {
		let e = this.receiverIDs.length > 0 ? h.getState().containers[this.receiverIDs[0]] : null;
		this._energyHistogram = ur({
			validPaths: this.validPaths,
			frequencies: this.frequencies,
			receiver: e,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n)
		});
	}
	calculateArrivalPressure(e, t, n = 1) {
		let r = this.sourceIDs.length > 0 ? h.getState().containers[this.sourceIDs[0]] : null;
		return it(e, t, {
			frequencies: this.frequencies,
			temperature: this.temperature,
			receiverGain: n,
			source: r?.directivityHandler ? r : null,
			polygonToSurface: this.polygonToSurface
		});
	}
	async calculateImpulseResponse() {
		let e = this.receiverIDs.length > 0 ? h.getState().containers[this.receiverIDs[0]] : null, t = await ar({
			validPaths: this.validPaths,
			frequencies: this.frequencies,
			receiver: e,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n),
			lateReverbTailEnabled: this.lateReverbTailEnabled,
			energyHistogram: this._energyHistogram,
			tailCrossfadeTime: this.tailCrossfadeTime,
			tailCrossfadeDuration: this.tailCrossfadeDuration,
			updateResult: (e, t) => {
				this.impulseResponse = e, or({
					ir: e,
					sampleRate: t,
					sourceIDs: this.sourceIDs,
					receiverIDs: this.receiverIDs,
					impulseResponseResult: this.impulseResponseResult,
					solverUuid: this.uuid
				});
			}
		});
		return this.impulseResponse = t, t;
	}
	async playImpulseResponse() {
		let e = await ee(this.impulseResponse, () => this.calculateImpulseResponse(), this.uuid, "BEAMTRACE_SET_PROPERTY");
		this.impulseResponse = e.impulseResponse;
	}
	async downloadImpulseResponse(e, t = x.sampleRate) {
		let n = await re(this.impulseResponse, () => this.calculateImpulseResponse(), e, t);
		this.impulseResponse = n.impulseResponse;
	}
	ambisonicImpulseResponse;
	ambisonicOrder = 1;
	async calculateAmbisonicImpulseResponse(e = 1) {
		let t = this.receiverIDs.length > 0 ? h.getState().containers[this.receiverIDs[0]] : null, n = await sr({
			validPaths: this.validPaths,
			frequencies: this.frequencies,
			receiver: t,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n),
			lateReverbTailEnabled: this.lateReverbTailEnabled,
			energyHistogram: this._energyHistogram,
			tailCrossfadeTime: this.tailCrossfadeTime,
			tailCrossfadeDuration: this.tailCrossfadeDuration,
			order: e
		});
		return this.ambisonicImpulseResponse = n, this.ambisonicOrder = e, n;
	}
	async downloadAmbisonicImpulseResponse(e, t = 1) {
		let n = await S(this.ambisonicImpulseResponse, (e) => this.calculateAmbisonicImpulseResponse(e), this.ambisonicOrder, t, e);
		this.ambisonicImpulseResponse = n.ambisonicImpulseResponse, this.ambisonicOrder = n.ambisonicOrder;
	}
	async calculateBinauralImpulseResponse(e = 1) {
		return this.ambisonicImpulseResponse && this.ambisonicOrder === e || (this.ambisonicImpulseResponse = await this.calculateAmbisonicImpulseResponse(e), this.ambisonicOrder = e), this.binauralImpulseResponse = await cr({
			ambisonicImpulseResponse: this.ambisonicImpulseResponse,
			order: e,
			hrtfSubjectId: this.hrtfSubjectId,
			headYaw: this.headYaw,
			headPitch: this.headPitch,
			headRoll: this.headRoll
		}), this.binauralImpulseResponse;
	}
	async playBinauralImpulseResponse(e = 1) {
		let t = await te(this.binauralImpulseResponse, () => this.calculateBinauralImpulseResponse(e), this.uuid, "BEAMTRACE_SET_PROPERTY");
		this.binauralImpulseResponse = t.binauralImpulseResponse;
	}
	async downloadBinauralImpulseResponse(e, t = 1) {
		let n = await ne(this.binauralImpulseResponse, () => this.calculateBinauralImpulseResponse(t), e);
		this.binauralImpulseResponse = n.binauralImpulseResponse;
	}
	calculateResponseByIntensity() {
		if (this.validPaths.length === 0 || this.receiverIDs.length === 0 || this.sourceIDs.length === 0) return;
		let e = this.receiverIDs[0], t = this.sourceIDs[0], n = h.getState().containers[e];
		this.responseByIntensity = ei({
			validPaths: this.validPaths,
			frequencies: this.frequencies,
			sourceId: t,
			receiverId: e,
			receiver: n,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n)
		});
	}
	downloadOctaveBandIR(e, t = x.sampleRate) {
		let n = this.receiverIDs.length > 0 ? h.getState().containers[this.receiverIDs[0]] : null;
		lr({
			validPaths: this.validPaths,
			frequencies: this.frequencies,
			receiver: n,
			arrivalPressure: (e, t, n) => this.calculateArrivalPressure(e, t, n),
			filename: e,
			sampleRate: t
		});
	}
	startQuickEstimate(e = 500) {
		let t = this.sourceIDs.length === 0 ? void 0 : h.getState().containers[this.sourceIDs[0]];
		ti(this, t, e);
	}
	reset() {
		this.validPaths = [], this.clearVisualization(), this.btSolver = null, this._lastTreeSignature = null, this.lastMetrics = null, this.responseByIntensity = void 0, this._quickEstimateInterval !== null && (window.clearInterval(this._quickEstimateInterval), this._quickEstimateInterval = null), this.quickEstimateResults = [], this.estimatedT30 = null, this.clearLevelTimeProgressionData(), this.selectedPath.geometry.setPoints(/* @__PURE__ */ new Float32Array()), this.clearSelectedBeams(), p.needsToRender = !0;
	}
	clearSelectedBeams() {
		X(this.selectedBeamsGroup);
	}
	get room() {
		return h.getState().containers[this.roomID];
	}
	get sources() {
		return this.sourceIDs.map((e) => h.getState().containers[e]).filter(Boolean);
	}
	get receivers() {
		return this.receiverIDs.map((e) => h.getState().containers[e]).filter(Boolean);
	}
	get numValidPaths() {
		return this.validPaths.length;
	}
	set maxReflectionOrderReset(e) {
		this.maxReflectionOrder = Math.max(0, Math.floor(e)), this._plotOrders = Array.from({ length: this.maxReflectionOrder + 1 }, (e, t) => t), this._visibleOrders = Array.from({ length: this.maxReflectionOrder + 1 }, (e, t) => t), this.sourceIDs.length > 0 && this.receiverIDs.length > 0 ? (this.calculate(), a("BEAMTRACE_CALCULATE_COMPLETE", this.uuid)) : this.reset();
	}
	get maxReflectionOrderReset() {
		return this.maxReflectionOrder;
	}
	get visualizationMode() {
		return this._visualizationMode;
	}
	set visualizationMode(e) {
		this._visualizationMode = e, ia({
			mode: e,
			validPaths: this.validPaths,
			btSolver: this.btSolver,
			virtualSourcesGroup: this.virtualSourcesGroup,
			drawBeamsFn: () => this.drawBeams(),
			drawPathsFn: () => this.drawPaths()
		});
	}
	get showAllBeams() {
		return this._showAllBeams;
	}
	set showAllBeams(e) {
		this._showAllBeams = e, (this._visualizationMode === "beams" || this._visualizationMode === "both") && (this.visualizationMode = this._visualizationMode);
	}
	get visibleOrders() {
		return this._visibleOrders;
	}
	set visibleOrders(e) {
		this._visibleOrders = e, this.visualizationMode = this._visualizationMode;
	}
	debugBeamPath(e) {
		if (!this.btSolver) {
			console.warn("BeamTraceSolver: No solver built. Run calculate() first.");
			return;
		}
		if (this.receiverIDs.length === 0) {
			console.warn("BeamTraceSolver: No receiver selected for debugging.");
			return;
		}
		let t = h.getState().containers[this.receiverIDs[0]];
		if (!t) {
			console.warn("BeamTraceSolver: Receiver not found.");
			return;
		}
		let n = [
			t.position.x,
			t.position.y,
			t.position.z
		];
		console.group(`🔍 Debugging beam path: [${e.join(" → ")}]`), this.btSolver.debugBeamPath(n, e), console.groupEnd();
	}
	setBSPDebug(e) {
		console.log(`BeamTraceSolver: BSP debug ${e ? "enabled" : "disabled"} (note: requires beam-trace package update to export setBSPDebug)`);
	}
	getDetailedPaths() {
		if (!this.btSolver) return console.warn("BeamTraceSolver: No solver built. Run calculate() first."), [];
		if (this.receiverIDs.length === 0) return console.warn("BeamTraceSolver: No receiver selected."), [];
		let e = h.getState().containers[this.receiverIDs[0]];
		return e ? this.btSolver.getDetailedPaths([
			e.position.x,
			e.position.y,
			e.position.z
		]) : (console.warn("BeamTraceSolver: Receiver not found."), []);
	}
	highlightPathByIndex(e) {
		let t = this.receiverIDs.length === 0 ? void 0 : h.getState().containers[this.receiverIDs[0]];
		ra({
			pathIndex: e,
			validPaths: this.validPaths,
			maxReflectionOrder: this.maxReflectionOrder,
			btSolver: this.btSolver,
			receiver: t,
			selectedPath: this.selectedPath,
			selectedBeamsGroup: this.selectedBeamsGroup
		});
	}
	clearPathHighlight() {
		this.selectedPath.geometry.setPoints(/* @__PURE__ */ new Float32Array()), this.clearSelectedBeams(), p.needsToRender = !0;
	}
};
{
	let e = $;
	n("BEAMTRACE_SET_PROPERTY", u), n("REMOVE_BEAMTRACE", i), n("ADD_BEAMTRACE", l(e)), n("BEAMTRACE_CALCULATE", (e) => {
		c.getState().solvers[e].calculate(), setTimeout(() => a("BEAMTRACE_CALCULATE_COMPLETE", e), 0);
	}), n("BEAMTRACE_RESET", (e) => {
		c.getState().solvers[e].reset();
	}), n("BEAMTRACE_PLAY_IR", (e) => {
		c.getState().solvers[e].playImpulseResponse().catch((e) => {
			window.alert(e.message || "Failed to play impulse response");
		});
	}), n("BEAMTRACE_DOWNLOAD_IR", (e) => {
		let t = c.getState().solvers[e], n = h.getState().containers, r = `ir-beamtrace-${t.sourceIDs.length > 0 && n[t.sourceIDs[0]]?.name || "source"}-${t.receiverIDs.length > 0 && n[t.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
		t.downloadImpulseResponse(r).catch((e) => {
			window.alert(e.message || "Failed to download impulse response");
		});
	}), n("BEAMTRACE_DOWNLOAD_AMBISONIC_IR", ({ uuid: e, order: t }) => {
		let n = c.getState().solvers[e], r = h.getState().containers, i = `ir-beamtrace-ambi-${n.sourceIDs.length > 0 && r[n.sourceIDs[0]]?.name || "source"}-${n.receiverIDs.length > 0 && r[n.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
		n.downloadAmbisonicImpulseResponse(i, t).catch((e) => {
			window.alert(e.message || "Failed to download ambisonic impulse response");
		});
	}), n("BEAMTRACE_PLAY_BINAURAL_IR", ({ uuid: e, order: t }) => {
		c.getState().solvers[e].playBinauralImpulseResponse(t).catch((e) => {
			window.alert(e.message || "Failed to play binaural impulse response");
		});
	}), n("BEAMTRACE_DOWNLOAD_BINAURAL_IR", ({ uuid: e, order: t }) => {
		let n = c.getState().solvers[e], r = h.getState().containers, i = `ir-beamtrace-${n.sourceIDs.length > 0 && r[n.sourceIDs[0]]?.name || "source"}-${n.receiverIDs.length > 0 && r[n.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
		n.downloadBinauralImpulseResponse(i, t).catch((e) => {
			window.alert(e.message || "Failed to download binaural impulse response");
		});
	}), n("BEAMTRACE_DOWNLOAD_OCTAVE_IR", (e) => {
		let t = c.getState().solvers[e], n = h.getState().containers, r = `ir-beamtrace-${t.sourceIDs.length > 0 && n[t.sourceIDs[0]]?.name || "source"}-${t.receiverIDs.length > 0 && n[t.receiverIDs[0]]?.name || "receiver"}`.replace(/[^a-zA-Z0-9-_]/g, "_");
		try {
			t.downloadOctaveBandIR(r);
		} catch (e) {
			window.alert(e.message || "Failed to download octave-band impulse responses");
		}
	}), n("BEAMTRACE_QUICK_ESTIMATE", (e) => {
		c.getState().solvers[e].startQuickEstimate();
	}), n("SHOULD_ADD_BEAMTRACE", () => {
		a("ADD_BEAMTRACE", void 0);
	});
}
export { $ as BeamTraceSolver, $ as default };

//# sourceMappingURL=beam-trace-Bf0qn-Uv.mjs.map