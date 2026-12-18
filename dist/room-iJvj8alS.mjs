import * as e from "three";
import { BufferGeometry as t, Float32BufferAttribute as n, LineBasicMaterial as r, LineSegments as i, Matrix3 as a, Vector3 as o } from "three";
import { d as s, t as c, u as l } from "./renderer-B79dm6PN.mjs";
import { t as u } from "./round-to-DxWR6jc0.mjs";
import { n as ee, r as te } from "./reflection-coefficient-B8nCP2_n.mjs";
import { d, g as f, h as p, m as ne, s as re } from "./store-Ctd8ger3.mjs";
import { O as ie, S as m, b as h, f as ae } from "./FileSaver.min-Dp5aJw_v.mjs";
import { t as oe } from "./rt-constants-q1198Iwb.mjs";
import { t as se } from "./acoustics-Dzd4pfVQ.mjs";
import { t as ce } from "./TessellateModifier-Csoa7W5p.mjs";
// node_modules/three/examples/jsm/helpers/VertexNormalsHelper.js
var g = new o(), _ = new o(), le = new a(), ue = class extends i {
	constructor(e, i = 1, a = 0xff0000) {
		let o = new t(), s = e.geometry.attributes.normal.count, c = new n(s * 2 * 3, 3);
		o.setAttribute("position", c), super(o, new r({
			color: a,
			toneMapped: !1
		})), this.object = e, this.size = i, this.type = "VertexNormalsHelper", this.matrixAutoUpdate = !1, this.isVertexNormalsHelper = !0, this.update();
	}
	update() {
		this.object.updateMatrixWorld(!0), le.getNormalMatrix(this.object.matrixWorld);
		let e = this.object.matrixWorld, t = this.geometry.attributes.position, n = this.object.geometry;
		if (n) {
			let r = n.attributes.position, i = n.attributes.normal, a = 0;
			for (let n = 0, o = r.count; n < o; n++) g.fromBufferAttribute(r, n).applyMatrix4(e), _.fromBufferAttribute(i, n), _.applyMatrix3(le).normalize().multiplyScalar(this.size).add(g), t.setXYZ(a, g.x, g.y, g.z), a += 1, t.setXYZ(a, _.x, _.y, _.z), a += 1;
		}
		t.needsUpdate = !0;
	}
	dispose() {
		this.geometry.dispose(), this.material.dispose();
	}
};
// src/common/chunk.ts
function de(e, t) {
	for (var n = [], r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
	return n;
}
// src/compute/acoustics/interpolate-alpha.ts
function v(e, t) {
	return function(n) {
		let r = 0;
		for (; n > t[r] && r < t.length;) r++;
		return r > 0 && r < t.length ? function(e, t, n, r, i) {
			return t + (Math.log10(i) - Math.log10(e)) / (Math.log10(n) - Math.log10(e)) * (r - t);
		}(t[r - 1], e[r - 1], t[r], e[r], n) : r === 0 ? e[r] : e[t.length - 1];
	};
}
// src/common/discretize.ts
function et(e, t, n) {
	return function(r) {
		return Math.round((n - t) / e * r);
	};
}
// src/compute/raytracer/brdf.ts
var tt = class {
	coefficients;
	steps;
	getIndex;
	constructor(e) {
		this.steps = e && e.steps || 10, this.coefficients = [];
		for (let e = 0; e < this.steps; e++) this.coefficients.push([]);
		this.getIndex = et(this.steps, 0, Math.PI), this.set(e.absorptionCoefficient, e.diffusionCoefficient);
	}
	get(e, t) {
		return this.coefficients[this.getIndex(e)][this.getIndex(t)];
	}
	set(e, t) {
		let n = 1 - e, r = n * (1 - t), i = (n - r) / this.steps;
		for (let e = 0; e < this.steps; e++) for (let t = 0; t < this.steps; t++) {
			this.coefficients[e][t] = i;
			let n = this.steps - e - 1;
			t === n && (this.coefficients[e][t] += r);
		}
		return this;
	}
	randomize() {
		let e;
		for (let t = 0; t < this.steps; t++) {
			e = 0;
			for (let n = 0; n < this.steps; n++) this.coefficients[t][n] = Math.random(), e += this.coefficients[t][n];
			for (let n = 0; n < this.steps; n++) this.coefficients[t][n] = this.coefficients[t][n] / e;
		}
		return this;
	}
}, nt = /* @__PURE__ */ ie({
	booleans: () => an,
	color: () => K,
	colorModule: () => K,
	connectors: () => si,
	expansions: () => ur,
	extrusions: () => cr,
	geometry: () => N,
	hulls: () => ei,
	math: () => D,
	measurements: () => sr,
	primitives: () => tn,
	text: () => ni,
	transforms: () => or,
	utils: () => ai
}), y = await import(
	/* @vite-ignore */
	(typeof window < "u" ? window.location.origin : "") + "/compute/modeling/jscad-modeling-bundle.js"
).then((e) => e.default), { maths: rt } = y, { vec2: b, vec3: x, mat4: S, plane: C, line2: w, line3: T } = rt, it = {
	...b,
	create: (e) => e ? b.fromValues(e[0] || 0, e[1] || 0) : b.create(),
	fromArray: (e) => b.fromValues(e[0], e[1]),
	fromValues: b.fromValues,
	clone: b.clone,
	add: b.add,
	subtract: b.subtract,
	scale: b.scale,
	dot: b.dot,
	cross: b.cross,
	length: b.length,
	normalize: b.normalize,
	distance: b.distance,
	equals: b.equals,
	transform: b.transform,
	negate: b.negate,
	rotate: b.rotate,
	angle: b.angle,
	lerp: b.lerp,
	min: b.min,
	max: b.max,
	abs: b.abs,
	squaredLength: b.squaredLength,
	squaredDistance: b.squaredDistance
}, E = {
	...x,
	create: (e) => e ? x.fromValues(e[0] || 0, e[1] || 0, e[2] || 0) : x.create(),
	fromArray: (e) => x.fromValues(e[0], e[1], e[2]),
	fromValues: x.fromValues,
	clone: x.clone,
	add: x.add,
	subtract: x.subtract,
	scale: x.scale,
	dot: x.dot,
	cross: x.cross,
	length: x.length,
	normalize: x.normalize,
	distance: x.distance,
	equals: x.equals,
	transform: x.transform,
	negate: x.negate,
	angle: x.angle,
	lerp: x.lerp,
	min: x.min,
	max: x.max,
	abs: x.abs,
	squaredLength: x.squaredLength,
	squaredDistance: x.squaredDistance,
	unit: x.normalize
}, D = {
	vec2: it,
	vec3: E,
	mat4: {
		...S,
		create: S.create,
		clone: S.clone,
		identity: S.identity,
		fromValues: S.fromValues,
		fromTranslation: S.fromTranslation,
		fromScaling: S.fromScaling,
		fromRotation: S.fromRotation,
		fromXRotation: S.fromXRotation,
		fromYRotation: S.fromYRotation,
		fromZRotation: S.fromZRotation,
		fromTaitBryanRotation: S.fromTaitBryanRotation,
		multiply: S.multiply,
		translate: S.translate,
		rotate: S.rotate,
		rotateX: S.rotateX,
		rotateY: S.rotateY,
		rotateZ: S.rotateZ,
		scale: S.scale,
		invert: S.invert,
		equals: S.equals,
		mirrorByPlane: S.mirrorByPlane,
		transform: S.transform
	},
	plane: {
		...C,
		create: C.create,
		clone: C.clone,
		equals: C.equals,
		flip: C.flip,
		fromPoints: C.fromPoints,
		fromNormalAndPoint: C.fromNormalAndPoint,
		signedDistanceToPoint: C.signedDistanceToPoint,
		transform: C.transform,
		fromPointsRandom: (e, t, n) => C.fromPoints(C.create(), e, t, n)
	},
	line2: {
		...w,
		create: w.create,
		clone: w.clone,
		equals: w.equals,
		fromPoints: w.fromPoints,
		direction: w.direction,
		origin: w.origin,
		closestPoint: w.closestPoint,
		distanceToPoint: w.distanceToPoint,
		transform: w.transform
	},
	line3: {
		...T,
		create: T.create,
		clone: T.clone,
		equals: T.equals,
		fromPoints: T.fromPoints,
		direction: T.direction,
		origin: T.origin,
		closestPoint: T.closestPoint,
		distanceToPoint: T.distanceToPoint,
		transform: T.transform
	},
	constants: rt.constants
}, { geometries: at } = y, { geom2: O, geom3: k, path2: A, poly3: j } = at, ot = {
	...O,
	create: O.create,
	clone: O.clone,
	isA: O.isA,
	toOutlines: O.toOutlines,
	toPoints: O.toPoints,
	transform: O.transform,
	reverse: O.reverse
}, M = {
	...k,
	create: k.create,
	clone: k.clone,
	isA: k.isA,
	toPolygons: k.toPolygons,
	transform: k.transform,
	fromPolygons: (e) => {
		let t = e.map((e) => j.isA(e) ? e : e.vertices ? j.create(e.vertices) : j.create(e));
		return k.create(t);
	}
}, N = {
	geom2: ot,
	geom3: M,
	path2: {
		...A,
		create: A.create,
		clone: A.clone,
		isA: A.isA,
		toPoints: A.toPoints,
		transform: A.transform,
		close: A.close,
		concat: A.concat,
		fromPoints: A.fromPoints,
		appendPoints: A.appendPoints,
		appendArc: A.appendArc,
		appendBezier: A.appendBezier,
		equals: A.equals,
		reverse: A.reverse
	},
	poly3: {
		...j,
		create: j.create,
		clone: j.clone,
		isA: j.isA,
		fromPoints: j.fromPoints,
		toPoints: (e) => e.vertices || j.toVertices(e),
		toVertices: j.toVertices,
		transform: j.transform,
		plane: (e) => {
			if (e.plane) return e.plane;
			let t = e.vertices || j.toVertices(e);
			return t.length >= 3 ? C.fromPoints(C.create(), t[0], t[1], t[2]) : C.create();
		},
		flip: (e) => ({
			vertices: (e.vertices || j.toVertices(e)).slice().reverse(),
			plane: e.plane ? C.flip(C.create(), e.plane) : null
		}),
		fromPointsAndPlane: (e, t) => ({
			vertices: e,
			plane: t
		}),
		measureBoundingSphere: (e) => {
			let t = e.vertices || j.toVertices(e);
			if (t.length === 0) return [[
				0,
				0,
				0
			], 0];
			let n = [
				0,
				0,
				0
			];
			for (let e of t) n[0] += e[0], n[1] += e[1], n[2] += e[2];
			n[0] /= t.length, n[1] /= t.length, n[2] /= t.length;
			let r = 0;
			for (let e of t) {
				let t = e[0] - n[0], i = e[1] - n[1], a = e[2] - n[2], o = t * t + i * i + a * a;
				o > r && (r = o);
			}
			return [n, Math.sqrt(r)];
		}
	}
}, { primitives: P } = y, F = (e) => e.reduce((e, t) => Array.isArray(t) ? e.concat(F(t)) : e.concat(t), []), st = (e = {}) => {
	let t = e.size ?? 1, n = Array.isArray(t) ? t : [
		t,
		t,
		t
	], r = e.center, i = P.cuboid({ size: n });
	return r && (i = y.transforms.translate(r, i)), i;
}, ct = (e = {}) => {
	let t = e.radius ?? e.r ?? 1, n = e.segments ?? e.resolution ?? 32, r = e.center, i = P.sphere({
		radius: t,
		segments: n
	});
	return r && (i = y.transforms.translate(r, i)), i;
}, lt = (e = {}) => {
	let t = e.radius ?? e.r ?? 1, n = e.height ?? e.h ?? 1, r = e.segments ?? e.resolution ?? 32, i = e.r1 ?? t, a = e.r2 ?? t, o = e.center, s;
	return s = i === a ? P.cylinder({
		radius: t,
		height: n,
		segments: r
	}) : P.cylinderElliptic({
		height: n,
		startRadius: [i, i],
		endRadius: [a, a],
		segments: r
	}), o && (s = y.transforms.translate(o, s)), s;
}, ut = (e = {}) => {
	let t = e.innerRadius ?? e.ri ?? 1, n = e.outerRadius ?? e.ro ?? 4, r = e.innerSegments ?? e.innerResolution ?? 32, i = e.outerSegments ?? e.outerResolution ?? 32;
	return P.torus({
		innerRadius: t,
		outerRadius: n,
		innerSegments: r,
		outerSegments: i
	});
}, dt = (e = {}) => {
	let t = e.points || [], n = e.faces || e.triangles || [];
	return P.polyhedron({
		points: t,
		faces: n
	});
}, en = (e = {}) => {
	let t = e.size ?? [1, 1], n = e.center, r = P.rectangle({ size: t });
	return n && (r = y.transforms.translate([
		n[0],
		n[1],
		0
	], r)), r;
}, tn = {
	cube: st,
	cuboid: P.cuboid,
	sphere: ct,
	cylinder: lt,
	torus: ut,
	polyhedron: dt,
	rectangle: en,
	square: en,
	circle: (e = {}) => {
		let t = e.radius ?? e.r ?? 1, n = e.segments ?? e.resolution ?? 32, r = e.center, i = P.circle({
			radius: t,
			segments: n
		});
		return r && (i = y.transforms.translate([
			r[0],
			r[1],
			0
		], i)), i;
	},
	ellipse: P.ellipse,
	polygon: (e = {}) => {
		let t = e.points || [];
		return P.polygon({ points: t });
	},
	arc: P.arc,
	ellipsoid: P.ellipsoid,
	geodesicSphere: P.geodesicSphere,
	roundedCuboid: P.roundedCuboid,
	roundedCylinder: P.roundedCylinder,
	roundedRectangle: P.roundedRectangle,
	star: P.star,
	line: P.line
}, { booleans: I } = y, nn = (...e) => {
	let t = F(e);
	return t.length === 0 ? M.create() : t.length === 1 ? t[0] : I.union(t);
}, rn = (...e) => {
	let t = F(e);
	return t.length === 0 ? M.create() : t.length === 1 ? t[0] : I.subtract(t);
}, an = {
	union: nn,
	subtract: rn,
	intersect: (...e) => {
		let t = F(e);
		return t.length === 0 ? M.create() : t.length === 1 ? t[0] : I.intersect(t);
	},
	difference: rn
}, { transforms: L } = y, R = (e, ...t) => {
	let n = F(t);
	if (n.length === 0) return M.create();
	let r = n.map((t) => L.translate(e, t));
	return r.length === 1 ? r[0] : r;
}, on = (e, ...t) => R([
	e,
	0,
	0
], ...t), sn = (e, ...t) => R([
	0,
	e,
	0
], ...t), cn = (e, ...t) => R([
	0,
	0,
	e
], ...t), z = (e, ...t) => {
	let n = F(t);
	if (n.length === 0) return M.create();
	let r = n.map((t) => L.rotate(e, t));
	return r.length === 1 ? r[0] : r;
}, ln = (e, ...t) => z([
	e,
	0,
	0
], ...t), un = (e, ...t) => z([
	0,
	e,
	0
], ...t), dn = (e, ...t) => z([
	0,
	0,
	e
], ...t), B = (e, ...t) => {
	let n = F(t);
	if (n.length === 0) return M.create();
	let r = n.map((t) => L.scale(e, t));
	return r.length === 1 ? r[0] : r;
}, er = (e, ...t) => B([
	e,
	1,
	1
], ...t), tr = (e, ...t) => B([
	1,
	e,
	1
], ...t), nr = (e, ...t) => B([
	1,
	1,
	e
], ...t), V = (e, ...t) => {
	let n = F(t);
	if (n.length === 0) return M.create();
	let r = n.map((t) => L.mirror(e, t));
	return r.length === 1 ? r[0] : r;
}, rr = (...e) => V({ normal: [
	1,
	0,
	0
] }, ...e), ir = (...e) => V({ normal: [
	0,
	1,
	0
] }, ...e), ar = (...e) => V({ normal: [
	0,
	0,
	1
] }, ...e), H = (e = {}, ...t) => {
	let n = F(t);
	if (n.length === 0) return M.create();
	let r = n.map((t) => L.center(e, t));
	return r.length === 1 ? r[0] : r;
}, or = {
	translate: R,
	translateX: on,
	translateY: sn,
	translateZ: cn,
	rotate: z,
	rotateX: ln,
	rotateY: un,
	rotateZ: dn,
	scale: B,
	scaleX: er,
	scaleY: tr,
	scaleZ: nr,
	mirror: V,
	mirrorX: rr,
	mirrorY: ir,
	mirrorZ: ar,
	center: H,
	centerX: (...e) => H({ axes: [
		!0,
		!1,
		!1
	] }, ...e),
	centerY: (...e) => H({ axes: [
		!1,
		!0,
		!1
	] }, ...e),
	centerZ: (...e) => H({ axes: [
		!1,
		!1,
		!0
	] }, ...e),
	transform: (e, ...t) => {
		let n = F(t);
		if (n.length === 0) return M.create();
		let r = n.map((t) => L.transform(e, t));
		return r.length === 1 ? r[0] : r;
	},
	align: L.align
}, { measurements: U } = y, sr = {
	measureArea: U.measureArea,
	measureBoundingBox: U.measureBoundingBox,
	measureBoundingSphere: U.measureBoundingSphere,
	measureCenter: U.measureCenter,
	measureCenterOfMass: U.measureCenterOfMass,
	measureDimensions: U.measureDimensions,
	measureVolume: U.measureVolume,
	measureAggregateArea: U.measureAggregateArea,
	measureAggregateVolume: U.measureAggregateVolume,
	measureAggregateBoundingBox: U.measureAggregateBoundingBox,
	measureEpsilon: U.measureEpsilon
}, { extrusions: W } = y, cr = {
	extrudeLinear: (e, ...t) => {
		let n = F(t);
		if (n.length === 0) return M.create();
		let r = n.map((t) => W.extrudeLinear(e, t));
		return r.length === 1 ? r[0] : r;
	},
	extrudeRotate: (e, ...t) => {
		let n = F(t);
		if (n.length === 0) return M.create();
		let r = n.map((t) => W.extrudeRotate(e, t));
		return r.length === 1 ? r[0] : r;
	},
	extrudeRectangular: W.extrudeRectangular,
	extrudeFromSlices: W.extrudeFromSlices,
	extrudeHelical: W.extrudeHelical
}, { expansions: lr } = y, ur = {
	expand: (e, ...t) => {
		let n = F(t);
		if (n.length === 0) return M.create();
		let r = n.map((t) => lr.expand(e, t));
		return r.length === 1 ? r[0] : r;
	},
	offset: (e, ...t) => {
		let n = F(t);
		if (n.length === 0) return ot.create();
		let r = n.map((t) => lr.offset(e, t));
		return r.length === 1 ? r[0] : r;
	}
}, { hulls: dr } = y, ei = {
	hull: (...e) => {
		let t = F(e);
		return t.length === 0 ? M.create() : dr.hull(t);
	},
	hullChain: (...e) => {
		let t = F(e);
		return t.length === 0 ? M.create() : dr.hullChain(t);
	}
}, { text: ti } = y, ni = {
	vectorText: ti.vectorText,
	vectorChar: ti.vectorChar
}, { colors: G } = y, ri = {
	black: [
		0,
		0,
		0
	],
	silver: [
		192 / 255,
		192 / 255,
		192 / 255
	],
	gray: [
		128 / 255,
		128 / 255,
		128 / 255
	],
	white: [
		1,
		1,
		1
	],
	maroon: [
		128 / 255,
		0,
		0
	],
	red: [
		1,
		0,
		0
	],
	purple: [
		128 / 255,
		0,
		128 / 255
	],
	fuchsia: [
		1,
		0,
		1
	],
	green: [
		0,
		128 / 255,
		0
	],
	lime: [
		0,
		1,
		0
	],
	olive: [
		128 / 255,
		128 / 255,
		0
	],
	yellow: [
		1,
		1,
		0
	],
	navy: [
		0,
		0,
		128 / 255
	],
	blue: [
		0,
		0,
		1
	],
	teal: [
		0,
		128 / 255,
		128 / 255
	],
	aqua: [
		0,
		1,
		1
	]
}, K = {
	color: (e, ...t) => {
		let n;
		n = typeof e == "string" ? [...ri[e.toLowerCase()] || G.colorNameToRgb(e), 1] : e.length === 3 ? [...e, 1] : e;
		let r = F(t).map((e) => G.colorize(n, e));
		return r.length === 1 ? r[0] : r;
	},
	cssColors: ri,
	colorize: G.colorize,
	colorNameToRgb: G.colorNameToRgb,
	hexToRgb: G.hexToRgb,
	hslToRgb: G.hslToRgb,
	hsvToRgb: G.hsvToRgb,
	rgbToHex: G.rgbToHex,
	rgbToHsl: G.rgbToHsl,
	rgbToHsv: G.rgbToHsv
}, { utils: ii } = y, ai = {
	flatten: F,
	degToRad: ii.degToRad,
	radToDeg: ii.radToDeg
}, oi = class e {
	point;
	axisvector;
	normalvector;
	constructor(e, t, n) {
		this.point = e, this.axisvector = E.normalize(E.create(), t), this.normalvector = E.normalize(E.create(), n);
	}
	normalized() {
		return new e(this.point, E.normalize(E.create(), this.axisvector), E.normalize(E.create(), this.normalvector));
	}
	transform(t) {
		let n = E.transform(E.create(), this.point, t), r = E.transform(E.create(), this.axisvector, t), i = E.transform(E.create(), this.normalvector, t);
		return new e(n, r, i);
	}
}, si = {
	Connector: oi,
	create: (e, t, n) => new oi(e, t, n)
}, { plane: q, vec3: J } = D, { poly3: Y } = N, X = 1e-5, ci = (e, t, n) => {
	let r = J.subtract(J.create(), n, t), i = (e[3] - J.dot(e, t)) / J.dot(e, r);
	Number.isNaN(i) && (i = 0), i > 1 && (i = 1), i < 0 && (i = 0);
	let a = J.create();
	return J.scale(a, r, i), J.add(a, a, t), a;
}, li = (e, t) => {
	let n = {
		type: 0,
		front: null,
		back: null
	}, r = t.vertices || Y.toVertices(t), i = r.length, a = t.plane || (r.length >= 3 ? q.fromPoints(q.create(), r[0], r[1], r[2]) : q.create());
	if (q.equals(a, e)) n.type = 0;
	else {
		let t = !1, o = !1, s = [];
		for (let n = 0; n < i; n++) {
			let i = J.dot(e, r[n]) - e[3], a = i < 0;
			s.push(a), i > X && (t = !0), i < -1e-5 && (o = !0);
		}
		if (!t && !o) n.type = J.dot(e, a) >= 0 ? 0 : 1;
		else if (!o) n.type = 2;
		else if (!t) n.type = 3;
		else {
			n.type = 4;
			let t = [], o = [], c = s[0];
			for (let n = 0; n < i; n++) {
				let a = r[n], l = n + 1;
				l >= i && (l = 0);
				let u = s[l];
				if (c === u) c ? o.push(a) : t.push(a);
				else {
					let n = ci(e, a, r[l]);
					c ? (o.push(a), o.push(n), t.push(n)) : (t.push(a), t.push(n), o.push(n));
				}
				c = u;
			}
			let l = X * X;
			if (o.length >= 3) {
				let e = o[o.length - 1];
				for (let t = 0; t < o.length; t++) {
					let n = o[t];
					J.squaredDistance(n, e) < l && (o.splice(t, 1), t--), e = n;
				}
			}
			if (t.length >= 3) {
				let e = t[t.length - 1];
				for (let n = 0; n < t.length; n++) {
					let r = t[n];
					J.squaredDistance(r, e) < l && (t.splice(n, 1), n--), e = r;
				}
			}
			t.length >= 3 && (n.front = ui(t, a)), o.length >= 3 && (n.back = ui(o, a));
		}
	}
	return n;
};
function ui(e, t) {
	return {
		vertices: e,
		plane: t
	};
}
function di(e) {
	let t = e.vertices || Y.toVertices(e);
	if (t.length === 0) return [[
		0,
		0,
		0
	], 0];
	let n = [
		0,
		0,
		0
	];
	for (let e of t) n[0] += e[0], n[1] += e[1], n[2] += e[2];
	n[0] /= t.length, n[1] /= t.length, n[2] /= t.length;
	let r = 0;
	for (let e of t) {
		let t = e[0] - n[0], i = e[1] - n[1], a = e[2] - n[2], o = t * t + i * i + a * a;
		o > r && (r = o);
	}
	return [n, Math.sqrt(r)];
}
function ea(e) {
	return {
		vertices: (e.vertices || Y.toVertices(e)).slice().reverse(),
		plane: e.plane ? q.flip(q.create(), e.plane) : null
	};
}
var ta = class e {
	parent = null;
	children = [];
	polygon = null;
	removed = !1;
	constructor() {}
	addPolygons(e) {
		if (!this.isRootNode()) throw Error("Assertion failed: can only add polygons to root node");
		for (let t of e) this.addChild(t);
	}
	remove() {
		if (!this.removed && (this.removed = !0, this.parent)) {
			let e = this.parent.children.indexOf(this);
			e >= 0 && this.parent.children.splice(e, 1), this.parent.recursivelyInvalidatePolygon();
		}
	}
	isRemoved() {
		return this.removed;
	}
	isRootNode() {
		return !this.parent;
	}
	invert() {
		if (!this.isRootNode()) throw Error("Assertion failed: can only invert from root node");
		this.invertSub();
	}
	getPolygon() {
		if (!this.polygon) throw Error("Assertion failed: node has no polygon");
		return this.polygon;
	}
	getPolygons(e) {
		let t = [[this]];
		for (let n = 0; n < t.length; ++n) {
			let r = t[n];
			for (let n of r) n.polygon ? e.push(n.polygon) : n.children.length > 0 && t.push(n.children);
		}
	}
	splitByPlane(e, t, n, r, i) {
		if (this.children.length > 0) {
			let a = [this.children];
			for (let o = 0; o < a.length; o++) {
				let s = a[o];
				for (let o of s) o.children.length > 0 ? a.push(o.children) : o._splitByPlane(e, t, n, r, i);
			}
		} else this._splitByPlane(e, t, n, r, i);
	}
	_splitByPlane(e, t, n, r, i) {
		let a = this.polygon;
		if (a) {
			let [o, s] = di(a), c = s + X, l = J.dot(e, o) - e[3];
			if (l > c) r.push(this);
			else if (l < -c) i.push(this);
			else {
				let o = li(e, a);
				switch (o.type) {
					case 0:
						t.push(this);
						break;
					case 1:
						n.push(this);
						break;
					case 2:
						r.push(this);
						break;
					case 3:
						i.push(this);
						break;
					case 4:
						if (o.front) {
							let e = this.addChild(o.front);
							r.push(e);
						}
						if (o.back) {
							let e = this.addChild(o.back);
							i.push(e);
						}
				}
			}
		}
	}
	addChild(t) {
		let n = new e();
		return n.parent = this, n.polygon = t, this.children.push(n), n;
	}
	invertSub() {
		let e = [[this]];
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			for (let t of n) t.polygon &&= ea(t.polygon), t.children.length > 0 && e.push(t.children);
		}
	}
	recursivelyInvalidatePolygon() {
		let e = this;
		for (; e && e.polygon;) e.polygon = null, e = e.parent;
	}
	clear() {
		let e = [[this]];
		for (let t = 0; t < e.length; ++t) {
			let n = e[t];
			for (let t of n) t.polygon = null, t.parent = null, t.children.length > 0 && e.push(t.children), t.children = [];
		}
	}
}, na = class e {
	plane = null;
	front = null;
	back = null;
	polygontreenodes = [];
	parent;
	constructor(e) {
		this.parent = e;
	}
	invert() {
		let e = [this];
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			n.plane &&= q.flip(q.create(), n.plane), n.front && e.push(n.front), n.back && e.push(n.back);
			let r = n.front;
			n.front = n.back, n.back = r;
		}
	}
	clipPolygons(e, t) {
		let n = {
			node: this,
			polygontreenodes: e
		}, r = [];
		do {
			let e = n.node, i = n.polygontreenodes;
			if (e.plane) {
				let n = [], a = [], o = t ? n : a;
				for (let t of i) t.isRemoved() || t.splitByPlane(e.plane, o, n, a, n);
				if (e.front && a.length > 0 && r.push({
					node: e.front,
					polygontreenodes: a
				}), e.back && n.length > 0) r.push({
					node: e.back,
					polygontreenodes: n
				});
				else for (let e of n) e.remove();
			}
			n = r.pop();
		} while (n !== void 0);
	}
	clipTo(e, t) {
		let n = this, r = [];
		do
			n.polygontreenodes.length > 0 && e.rootnode.clipPolygons(n.polygontreenodes, t), n.front && r.push(n.front), n.back && r.push(n.back), n = r.pop();
		while (n !== void 0);
	}
	addPolygonTreeNodes(t) {
		let n = {
			node: this,
			polygontreenodes: t
		}, r = [];
		do {
			let t = n.node, i = n.polygontreenodes;
			if (i.length === 0) {
				n = r.pop();
				continue;
			}
			if (!t.plane) {
				let e = i[Math.floor(i.length / 2)].getPolygon();
				t.plane = e.plane || q.fromPoints(q.create(), e.vertices[0], e.vertices[1], e.vertices[2]);
			}
			let a = [], o = [];
			for (let e of i) e.splitByPlane(t.plane, t.polygontreenodes, o, a, o);
			a.length > 0 && (t.front ||= new e(t), r.push({
				node: t.front,
				polygontreenodes: a
			})), o.length > 0 && (t.back ||= new e(t), r.push({
				node: t.back,
				polygontreenodes: o
			})), n = r.pop();
		} while (n !== void 0);
	}
	getParentPlaneNormals(e, t) {
		t > 0 && this.parent && this.parent.plane && (e.push([
			this.parent.plane[0],
			this.parent.plane[1],
			this.parent.plane[2]
		]), this.parent.getParentPlaneNormals(e, t - 1));
	}
}, ra = class {
	polygonTree;
	rootnode;
	constructor(e) {
		this.polygonTree = new ta(), this.rootnode = new na(null), e && this.addPolygons(e);
	}
	invert() {
		this.polygonTree.invert(), this.rootnode.invert();
	}
	clipTo(e, t) {
		this.rootnode.clipTo(e, !!t);
	}
	allPolygons() {
		let e = [];
		return this.polygonTree.getPolygons(e), e;
	}
	addPolygons(e) {
		let t = Array(e.length);
		for (let n = 0; n < e.length; n++) t[n] = this.polygonTree.addChild(e[n]);
		this.rootnode.addPolygonTreeNodes(t);
	}
};
({ ...nt });
var Z = {
	connectors: si,
	geometry: N,
	math: D,
	primitives: tn,
	text: ni,
	booleans: an,
	expansions: ur,
	extrusions: cr,
	hulls: ei,
	measurements: sr,
	transforms: or,
	color: K,
	utils: ai,
	splitLineByPlane: ci,
	splitPolygonByPlane: li,
	Tree: ra,
	PolygonTreeNode: ta,
	Node: na
}, ia = (e) => (t, n) => Math.abs(t - n) < e, aa = (e, t) => {
	if (t <= e[0]) return [e[0], e[1]];
	if (t >= e[e.length - 1]) return [e[e.length - 2], e[e.length - 1]];
	for (let n = 1; n < e.length; n++) if (ae(t, e[n - 1], e[n])) return [e[n - 1], e[n]];
	throw Error("value could not be found within input array");
}, oa = [
	[
		.003,
		.003,
		.003,
		.003,
		.017,
		.034,
		.043,
		.046
	],
	[
		.009,
		.007,
		.022,
		.023,
		.08,
		.207,
		.25,
		.302
	],
	[
		.014,
		.011,
		.04,
		.152,
		.33,
		.448,
		.497,
		.529
	],
	[
		.017,
		.034,
		.115,
		.443,
		.664,
		.77,
		.83,
		.851
	],
	[
		.02,
		.072,
		.256,
		.724,
		.882,
		.902,
		.922,
		.934
	],
	[
		.049,
		.175,
		.698,
		.874,
		.94,
		.957,
		.977,
		.989
	]
], sa = [
	63,
	125,
	250,
	500,
	1e3,
	2e3,
	4e3,
	8e3
], Q = [
	.01,
	.05,
	.25,
	.55,
	.8,
	.9
];
function ca(e) {
	let [t, n] = aa(Q, e), r = oa[Q.indexOf(t)], i = oa[Q.indexOf(n)];
	return v(r.map((a, o) => function(e, t, n, r, i) {
		return t + (i - e) / (n - e) * (r - t);
	}(t, r[o], n, i[o], e)), sa);
}
// src/objects/surface-element.ts
var la = class {
	bufferAttribute;
	a;
	b;
	c;
	constructor(e, t, n, r) {
		this.bufferAttribute = e, this.a = t, this.b = n, this.c = r;
	}
}, $ = {
	materials: {
		selected: new e.MeshLambertMaterial({
			fog: !1,
			color: new e.Color(5227511),
			transparent: !0,
			opacity: .6,
			side: e.DoubleSide,
			reflectivity: .15,
			depthWrite: !0,
			depthTest: !1,
			name: "surface-selected-material"
		}),
		hovered: new e.MeshLambertMaterial({
			fog: !1,
			color: new e.Color(0xffeb3b),
			transparent: !0,
			opacity: .4,
			side: e.DoubleSide,
			reflectivity: .15,
			depthWrite: !0,
			depthTest: !1,
			name: "surface-hovered-material"
		}),
		mesh: new e.MeshLambertMaterial({
			fog: !1,
			transparent: !0,
			opacity: .1,
			side: e.DoubleSide,
			reflectivity: .15,
			color: new e.Color(0xaaaaaa),
			depthWrite: !0,
			depthTest: !1,
			name: "surface-material"
		}),
		wire: new e.MeshBasicMaterial({
			fog: !1,
			side: e.FrontSide,
			wireframe: !0,
			color: 2895149,
			name: "surface-wireframe-material"
		}),
		line: new e.LineBasicMaterial({
			fog: !1,
			color: 0x999999,
			name: "surface-edges-material"
		})
	},
	wireframeVisible: !1,
	edgesVisible: !0,
	fillSurface: !0,
	displayVertexNormals: !1,
	scatteringCoefficient: .1
};
function ua(t) {
	let n = new e.BufferGeometry();
	if (!t.data) return n;
	let r = t.data.attributes;
	return r.position && n.setAttribute("position", new e.BufferAttribute(new Float32Array(r.position.array), r.position.itemSize, r.position.normalized)), r.normals ? n.setAttribute("normals", new e.BufferAttribute(new Float32Array(r.normals.array), r.normals.itemSize, r.normals.normalized)) : (n.computeVertexNormals(), n.setAttribute("normals", n.getAttribute("normal"))), r.texCoords && n.setAttribute("texCoords", new e.BufferAttribute(new Float32Array(r.texCoords.array), r.texCoords.itemSize, r.texCoords.normalized)), t.name && (n.name = t.name), t.uuid && (n.uuid = t.uuid), n;
}
var da = class t extends l {
	mesh;
	wire;
	edges;
	center;
	triangles;
	fillSurface;
	vertexNormals;
	_triangles;
	selectedMaterial;
	normalMaterial;
	normalColor;
	tessellatedMesh = null;
	numHits;
	absorption;
	absorptionFunction;
	reflection;
	reflectionFunction;
	pressureReflectionFunction;
	_scatteringCoefficient;
	scatteringFunction;
	_acousticMaterial;
	brdf;
	area;
	isPlanar;
	edgeLoop;
	polygon;
	normal;
	eventDestructors;
	constructor(e, t) {
		super(e), this.kind = "surface", this.eventDestructors = [], t && this.init(t, !0);
	}
	destroyEvents() {
		for (; this.eventDestructors.length > 0;) this.eventDestructors[this.eventDestructors.length - 1](), this.eventDestructors.pop();
	}
	init(t, n = !1) {
		n || (this.remove(this.mesh), this.remove(this.wire), this.remove(this.edges), this.remove(this.vertexNormals), this.destroyEvents());
		let r = {
			...$,
			...t
		};
		this.numHits = 0, this.fillSurface = r.fillSurface, this.wire = new e.Mesh(r.geometry, r.materials.wire), this.wire.geometry.name = "surface-wire-geometry", this.mesh = new e.Mesh(r.geometry, r.materials.mesh), this.mesh.geometry.name = "surface-geometry", this.mesh.geometry.computeBoundingBox(), this.mesh.geometry.computeBoundingSphere(), this.mesh.geometry.computeVertexNormals(), this.vertexNormals = new ue(this.mesh, .25, 0xff0000), this.vertexNormals.geometry.name = "surface-vertex-normals-geometry", this.triangles = de(de(Array.from(r.geometry.getAttribute("position").array), 3), 3), this._triangles = this.triangles.map((t) => new e.Triangle(new e.Vector3(t[0][0], t[0][1], t[0][2]), new e.Vector3(t[1][0], t[1][1], t[1][2]), new e.Vector3(t[2][0], t[2][1], t[2][2]))), this.normal = new e.Vector3(), this._triangles[0].getNormal(this.normal), this.center = new e.Vector3();
		let i = 0;
		this._triangles.forEach((t) => {
			let n = t.getArea();
			i += n, this.center.add(t.getMidpoint(new e.Vector3()).multiplyScalar(n));
		}), this.center.divideScalar(i), this.selectedMaterial = $.materials.selected, this.normalMaterial = $.materials.mesh, this.normalColor = new e.Color(0xaaaaaa);
		let a = {};
		this.triangles.forEach((t, n) => {
			let r = this._triangles[n].getNormal(new e.Vector3()).toArray().map((e) => u(e, 5));
			for (let e = 0; e < 3; e++) {
				let i = [t[e], t[(e + 1) % 3]], o = JSON.stringify([i.sort(), r]);
				a[o] ? a[o].keep = !1 : a[o] = {
					keep: !0,
					line: i,
					triangle_normal: r,
					triangle_index: n
				};
			}
		});
		let o = [];
		Object.keys(a).reduce((e, t) => (a[t].keep && e.push(a[t].line), e), []).forEach((e) => {
			e.forEach((e) => {
				o.push(e[0], e[1], e[2]);
			});
		});
		let s = new e.BufferGeometry();
		s.setAttribute("position", new e.Float32BufferAttribute(o, 3)), this.edges = new e.LineSegments(s, $.materials.line), this.edges.geometry.name = "surface-edges-geometry", this.add(this.mesh), this.mesh.visible = this.fillSurface, this.add(this.wire), this.wireframeVisible = t.wireframeVisible || $.wireframeVisible, this.add(this.edges), this.edgesVisible = t.edgesVisible || $.edgesVisible, this.add(this.vertexNormals), this.displayVertexNormals = t.displayVertexNormals || $.displayVertexNormals, this.absorption = [
			0,
			.04,
			.23,
			.52,
			.9,
			.94,
			.66,
			.66
		];
		let c = [
			63,
			125,
			250,
			500,
			1e3,
			2e3,
			4e3,
			8e3
		];
		this.absorptionFunction = v(this.absorption, c), this.reflectionFunction = (e, t) => te(this.absorptionFunction(e), t), this.pressureReflectionFunction = (e, t) => ee(this.absorptionFunction(e), t), this.scatteringCoefficient = t.scatteringCoefficient || $.scatteringCoefficient, this.acousticMaterial = t.acousticMaterial, this.getArea(), this.edgeLoop = this.calculateEdgeLoop();
		let l = this.edgeLoop.map((e) => Z.math.vec3.fromArray([
			e.x,
			e.y,
			e.z
		])), d = Z.math.plane.fromPoints(Z.math.plane.create(), l[0], l[1], l[2]);
		this.polygon = Z.geometry.poly3.fromPointsAndPlane(l, d);
		let f = ia(1e-6), p = (e, t) => !f(e.x, t[0]) || !f(e.y, t[1]) || !f(e.z, t[2]);
		p(this.normal, this.polygon.plane) && (this.polygon = Z.geometry.poly3.fromPointsAndPlane(l, Z.math.plane.fromPoints(Z.math.plane.create(), l[2], l[1], l[0])), p(this.normal, this.polygon.plane));
	}
	dispose() {
		this.parent && this.parent.remove(this), super.dispose();
	}
	save() {
		return {
			kind: this.kind,
			visible: this.visible,
			acousticMaterial: this.acousticMaterial,
			geometry: this.mesh.geometry.toJSON(),
			displayVertexNormals: this.displayVertexNormals,
			fillSurface: this.fillSurface,
			wireframeVisible: this.wireframeVisible,
			edgesVisible: this.edgesVisible,
			scatteringCoefficient: this.scatteringCoefficient,
			name: this.name,
			position: this.position.toArray(),
			rotation: this.rotation.toArray().slice(0, 3),
			scale: this.scale.toArray(),
			uuid: this.uuid
		};
	}
	restore(e) {
		return this.init({
			acousticMaterial: e.acousticMaterial,
			geometry: ua(e.geometry),
			wireframeVisible: e.wireframeVisible,
			edgesVisible: e.edgesVisible,
			fillSurface: e.fillSurface,
			displayVertexNormals: e.displayVertexNormals,
			scatteringCoefficient: e.scatteringCoefficient
		}), this.visible = e.visible, this.uuid = e.uuid, this.position.set(e.position[0], e.position[1], e.position[2]), this.rotation.set(e.rotation[0], e.rotation[1], e.rotation[2], "XYZ"), this.scale.set(e.scale[0], e.scale[1], e.scale[2]), this;
	}
	select() {
		this.selected = !0, this.mesh.material = this.selectedMaterial, this.mesh.material.needsUpdate = !0;
	}
	deselect() {
		this.selected = !1, this.mesh.material = this.normalMaterial, this.mesh.material.needsUpdate = !0;
	}
	hover() {
		this.selected || (this.mesh.material = $.materials.hovered, this.mesh.material.needsUpdate = !0);
	}
	unhover() {
		this.selected ? this.mesh.material = this.selectedMaterial : this.mesh.material = this.normalMaterial, this.mesh.material.needsUpdate = !0;
	}
	resetHits() {
		this.numHits = 0;
	}
	getArea() {
		this.area = 0;
		for (let e = 0; e < this._triangles.length; e++) this.area += this._triangles[e].getArea();
		return this.area;
	}
	getEdges() {
		return this.edges;
	}
	calculateEdgeLoop() {
		let t = this.edges.geometry.getAttribute("position"), n = [];
		for (let r = 0; r < t.count; r++) n.push(new e.Vector3(t.getX(r), t.getY(r), t.getZ(r)));
		let r = de(n, 2), i = [], a = 0;
		for (i.push(r[a][0]), i.push(r[a][1]); i.length < r.length;) for (let e = 0; e < r.length; e++) if (e !== a) {
			if (i[i.length - 1].equals(r[e][0])) {
				i.push(r[e][1]), a = e;
				break;
			}
			if (i[i.length - 1].equals(r[e][1])) {
				i.push(r[e][0]), a = e;
				break;
			}
		}
		return i;
	}
	mergeSurfaces(n) {
		let r = this.name + "-merged", i = this.acousticMaterial, a = new e.BufferGeometry(), o = {};
		for (let e = 0; e < n.length; e++) {
			let t = n[e].mesh.geometry;
			Object.keys(t.attributes).forEach((e) => {
				e.match(/position|normals?/gim) && (o[e] ? o[e].arr = o[e].arr.concat(Array.from(t.attributes[e].array)) : o[e] = {
					arr: Array.from(t.attributes[e].array),
					itemSize: t.attributes[e].itemSize
				});
			});
		}
		return Object.keys(o).forEach((t) => {
			a.setAttribute(t, new e.BufferAttribute(new Float32Array(o[t].arr), o[t].itemSize));
		}), new t(r, {
			geometry: a,
			acousticMaterial: i
		});
	}
	tessellate(t) {
		this.tessellatedMesh && this.remove(this.tessellatedMesh);
		let n = t.modify(this.geometry);
		this.tessellatedMesh = new e.Mesh(n, this.wire.material), this.add(this.tessellatedMesh);
		let r = n.getAttribute("position"), i = [];
		for (let e = 0; e < r.count; e += 3) {
			let t = new la(r, e + 0, e + 1, e + 2);
			i.push(t);
		}
		return this.tessellatedMesh;
	}
	get edgesVisible() {
		return this.edges.visible;
	}
	set edgesVisible(e) {
		this.edges.visible = e;
	}
	get acousticMaterial() {
		return this._acousticMaterial;
	}
	set acousticMaterial(e) {
		this._acousticMaterial = e;
		let t = Object.keys(this._acousticMaterial.absorption).map((e) => Number(e));
		if (this.absorption = t.map((e) => this._acousticMaterial.absorption[String(e)]), this.absorptionFunction = v(this.absorption, t), this.reflectionFunction = (e, t) => te(this.absorptionFunction(e), t), this.pressureReflectionFunction = (e, t) => ee(this.absorptionFunction(e), t), e.scattering) {
			let t = Object.keys(e.scattering).map(Number), n = t.map((t) => e.scattering[String(t)]);
			this.scatteringFunction = v(n, t), this._scatteringCoefficient = this.scatteringFunction(500);
		}
		this.brdf = [], Object.keys(this.acousticMaterial.absorption).map(Number).forEach((e) => {
			this.brdf.push(new tt({
				absorptionCoefficient: this.acousticMaterial.absorption[String(e)],
				diffusionCoefficient: this.scatteringFunction(e)
			}));
		});
	}
	get displayVertexNormals() {
		return this.vertexNormals.visible;
	}
	set displayVertexNormals(e) {
		this.vertexNormals.visible = e;
	}
	get geometry() {
		return this.mesh.geometry;
	}
	get faces() {
		return this._triangles;
	}
	get wireframeVisible() {
		return this.wire.visible;
	}
	set wireframeVisible(e) {
		this.wire.visible = e;
	}
	get tessellatedMeshVisible() {
		return this.tessellatedMesh ? this.tessellatedMesh.visible : !1;
	}
	set tessellatedMeshVisible(e) {
		this.tessellatedMesh && (this.tessellatedMesh.visible = e);
	}
	get isTessellated() {
		return this.tessellatedMesh !== null;
	}
	get room() {
		return this.parent.parent;
	}
	get brief() {
		return {
			uuid: this.uuid,
			name: this.name,
			selected: this.selected,
			kind: this.kind,
			children: []
		};
	}
	get scatteringCoefficient() {
		return this._scatteringCoefficient;
	}
	set scatteringCoefficient(e) {
		this._scatteringCoefficient = e, this.scatteringFunction = ca(e);
	}
};
m("ADD_SURFACE", d(da)), m("REMOVE_SURFACE", ne), m("SURFACE_SET_PROPERTY", p), m("SURFACE_HOVER", (e) => {
	let { containers: t } = f.getState(), n = t[e];
	n && n.hover && (n.hover(), h("RENDER", void 0));
}), m("SURFACE_UNHOVER", (e) => {
	let { containers: t } = f.getState(), n = t[e];
	n && n.unhover && (n.unhover(), h("RENDER", void 0));
});
// src/objects/room.ts
var eo = class t extends l {
	boundingBox;
	surfaces;
	volume;
	units;
	originalFileName;
	originalFileData;
	surfaceMap;
	temperature;
	humidity;
	constructor(e, t) {
		super(e || "new room"), this.kind = "room", this.temperature = t?.temperature ?? 20, this.humidity = t?.humidity ?? 40, t && this.init(t, !0);
	}
	init(e, t = !1) {
		t || this.remove(this.surfaces), this.surfaces = new l("surfaces"), this.originalFileName = e.originalFileName || "", this.originalFileData = e.originalFileData || "", this.units = e.units || re.METERS, e.surfaces.forEach((e) => {
			e.kind === "surface" && h("ADD_SURFACE", e), e.traverse((e) => {
				e.kind && e.kind === "surface" && h("ADD_SURFACE", e);
			}), this.surfaces.add(e);
		}), this.add(this.surfaces), this.calculateBoundingBox(), this.volume = this.volumeOfMesh(), this.surfaceMap = this.allSurfaces.reduce((e, t) => (e[t.uuid] = t, e), {}), c.add(this);
	}
	dispose() {
		c.remove(this), this.allSurfaces.forEach((e) => {
			h("REMOVE_SURFACE", e.uuid);
		}), super.dispose();
	}
	save() {
		return {
			surfaces: this.surfaces.children.map((e) => e.save()),
			kind: this.kind,
			name: this.name,
			uuid: this.uuid,
			units: this.units,
			originalFileData: this.originalFileData,
			originalFileName: this.originalFileName,
			visible: this.visible,
			position: this.position.toArray(),
			rotation: this.rotation.toArray().slice(0, 3),
			scale: this.scale.toArray(),
			temperature: this.temperature,
			humidity: this.humidity
		};
	}
	restore(e) {
		function t(e) {
			if (e.kind === "surface") return new da(e.name).restore(e);
			{
				let n = new l(e.name).restore(e);
				return e.children?.forEach((e) => {
					n.add(t(e));
				}), n;
			}
		}
		return this.init({
			...e,
			surfaces: e.surfaces.map((e) => t(e))
		}), this.visible = e.visible, this.position.set(e.position[0], e.position[1], e.position[2]), this.rotation.set(e.rotation[0], e.rotation[1], e.rotation[2], "XYZ"), this.scale.set(e.scale[0], e.scale[1], e.scale[2]), this.uuid = e.uuid, this.temperature = e.temperature ?? 20, this.humidity = e.humidity ?? 40, this;
	}
	static from(e) {
		return new t(e.name).restore(e);
	}
	select() {
		this.surfaces.select();
	}
	deselect() {
		this.surfaces.deselect();
	}
	calculateBoundingBox() {
		return this.boundingBox = this.allSurfaces.reduce((e, t) => {
			t.geometry.computeBoundingBox();
			let n = t.geometry.boundingBox;
			return n ? e.union(n) : e;
		}, new e.Box3()), this.boundingBox;
	}
	signedVolumeOfTriangle(e, t, n) {
		return e.dot(t.clone().cross(n)) / 6;
	}
	volumeOfMesh() {
		let e = 0;
		return this.allSurfaces.forEach((t) => {
			t._triangles.forEach((t) => {
				e += this.signedVolumeOfTriangle(t.a, t.b, t.c);
			});
		}), Math.abs(e);
	}
	calculateMeanAbsorptionCoefficientFromHits(e = se) {
		let t = 0, n = [];
		for (let r = 0; r < this.allSurfaces.length; r++) {
			let i = this.allSurfaces[r].numHits;
			t += i, n.push(e.map((e) => this.allSurfaces[r].absorptionFunction(e) * i));
		}
		if (t > 0) {
			console.log(n);
			let r = [];
			for (let i = 0; i < e.length; i++) {
				let e = 0;
				for (let t = 0; t < n.length; t++) e += n[t][i];
				r.push(e / t);
			}
			return {
				meanAbsorption: r,
				totalHits: t
			};
		}
		return {
			meanAbsorption: Array(n[0].length).fill(0),
			totalHits: 0
		};
	}
	calculateRT60FromHits(e = se) {
		this.volume = this.volumeOfMesh();
		let t = oe[this.units] || oe[re.METERS], { totalHits: n, meanAbsorption: r } = this.calculateMeanAbsorptionCoefficientFromHits(e), i = this.allSurfaces.reduce((e, t) => e + t.getArea(), 0);
		return n > 0 ? [e, r.map((e) => t * this.volume / (e * i))] : [e, r];
	}
	tessellateSurfaces(e = .1, t = 6) {
		let n = new ce(e, t);
		this.allSurfaces.forEach((e) => e.tessellate(n));
	}
	get allSurfaces() {
		let e = [];
		return this.surfaces.traverse((t) => {
			t.kind && t.kind === "surface" && e.push(t);
		}), e;
	}
	get brief() {
		return {
			uuid: this.uuid,
			name: this.name,
			selected: this.selected,
			children: this.allSurfaces.map((e) => e.brief),
			kind: this.kind
		};
	}
};
m("ADD_ROOM", d(eo)), m("REMOVE_ROOM", ne), m("ROOM_SET_PROPERTY", p);
var to = () => s("room");
export { ia as i, to as n, da as r, eo as t };

//# sourceMappingURL=room-iJvj8alS.mjs.map