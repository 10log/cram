import { create as e } from "zustand";
// \0rolldown/runtime.js
var t = Object.create, n = Object.defineProperty, r = Object.getOwnPropertyDescriptor, i = Object.getOwnPropertyNames, a = Object.getPrototypeOf, o = Object.prototype.hasOwnProperty, s = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, c = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), l = (e, t) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in e) n(r, i, {
		get: e[i],
		enumerable: !0
	});
	return t & 1 || n(r, Symbol.toStringTag, { value: "Module" }), t & 2 ? r : Object.preventExtensions(r);
}, u = (e, t, a, s) => {
	if (t && typeof t == "object" || typeof t == "function") for (let c of i(t)) !o.call(e, c) && c !== a && (s = r(t, c), n(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => t[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, ee = (e, r, i) => (i = e == null ? {} : t(a(e)), u(r || !e || !e.__esModule || !o.call(e, "default") ? n(i, "default", {
	value: e,
	enumerable: !0
}) : i, e)), d = (e) => o.call(e, "module.exports") ? e["module.exports"] : u(n({}, "__esModule", { value: !0 }), e), te = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), f = [];
for (let e = 0; e < 256; ++e) f.push((e + 256).toString(16).slice(1));
function ne(e, t = 0) {
	return (f[e[t + 0]] + f[e[t + 1]] + f[e[t + 2]] + f[e[t + 3]] + "-" + f[e[t + 4]] + f[e[t + 5]] + "-" + f[e[t + 6]] + f[e[t + 7]] + "-" + f[e[t + 8]] + f[e[t + 9]] + "-" + f[e[t + 10]] + f[e[t + 11]] + f[e[t + 12]] + f[e[t + 13]] + f[e[t + 14]] + f[e[t + 15]]).toLowerCase();
}
// node_modules/uuid/dist/rng.js
var re = /* @__PURE__ */ new Uint8Array(16);
// node_modules/uuid/dist/v4.js
function ie(e, t, n) {
	return !t && !e && crypto.randomUUID ? crypto.randomUUID() : ae(e, t, n);
}
function ae(e, t, n) {
	e ||= {};
	let r = e.random ?? e.rng?.() ?? crypto.getRandomValues(re);
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if ((n ||= 0) < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return ne(r);
}
var p = new class {
	static postMessage(e) {
		throw Error("Method not implemented.");
	}
	dictionary;
	messageListeners;
	events;
	lastMessage;
	constructor() {
		this.dictionary = {}, this.messageListeners = {}, this.events = {}, this.lastMessage = "";
	}
	addMessageHandler(e, t) {
		let n = ie();
		return this.dictionary[e] ? (this.dictionary[e][n] = t, [e, n]) : (this.dictionary[e] = { [n]: t }, [e, n]);
	}
	removeMessage(e) {
		this.dictionary[e] && delete this.dictionary[e];
	}
	removeMessageHandler(e, t) {
		this.dictionary[e][t] && delete this.dictionary[e][t];
	}
	postMessage(e, ...t) {
		if (e !== this.lastMessage && (this.lastMessage = e), this.dictionary[e]) {
			let n = [];
			return Object.keys(this.dictionary[e]).forEach((r) => {
				let i = this.dictionary[e][r](n, ...t);
				n.push(i);
			}), n;
		}
		return [];
	}
	before(e, t) {
		return this.events[e] || (this.events[e] = {
			before: /* @__PURE__ */ new Set(),
			on: /* @__PURE__ */ new Set(),
			after: /* @__PURE__ */ new Set()
		}), this.events[e].before.add(t), (() => {
			this.events[e]?.before.delete(t);
		});
	}
	on(e, t) {
		return this.events[e] || (this.events[e] = {
			before: /* @__PURE__ */ new Set(),
			on: /* @__PURE__ */ new Set(),
			after: /* @__PURE__ */ new Set()
		}), this.events[e].on.add(t), (() => {
			this.events[e]?.on.delete(t);
		});
	}
	after(e, t) {
		return this.events[e] || (this.events[e] = {
			before: /* @__PURE__ */ new Set(),
			on: /* @__PURE__ */ new Set(),
			after: /* @__PURE__ */ new Set()
		}), this.events[e].after.add(t), (() => {
			this.events[e]?.after.delete(t);
		});
	}
	emit(e, t) {
		if (this.events[e]) {
			if (this.events[e].before.size > 0) for (let n of this.events[e].before) {
				let e = n(t);
				if (e !== void 0 && !e) return;
			}
			for (let n of this.events[e].on) {
				let e = n(t);
				if (e !== void 0 && !e) break;
			}
			if (this.events[e].after.size > 0) for (let n of this.events[e].after) {
				let e = n(t);
				if (e !== void 0 && !e) break;
			}
		}
	}
	addMessageListener(e) {
		let t = ie();
		this.messageListeners[t] = e;
	}
	removeMessageListener(e) {
		this.messageListeners[e] && delete this.messageListeners[e];
	}
	clear() {
		this.dictionary = {}, this.messageListeners = {};
		for (let e of Object.keys(this.events)) this.events[e] && (this.events[e].before.clear(), this.events[e].on.clear(), this.events[e].after.clear());
		this.events = {}, this.lastMessage = "", console.log("[Messenger] Cleared all handlers");
	}
}(), m = p.emit.bind(p);
p.before.bind(p);
var oe = p.on.bind(p), se = p.after.bind(p), ce = p.postMessage.bind(p);
p.addMessageHandler.bind(p);
var le = p.removeMessageHandler.bind(p), ue = Symbol.for("immer-nothing"), de = Symbol.for("immer-draftable"), h = Symbol.for("immer-state"), et = process.env.NODE_ENV === "production" ? [] : [
	function(e) {
		return `The plugin for '${e}' has not been loaded into Immer. To enable the plugin, import and call \`enable${e}()\` when initializing your application.`;
	},
	function(e) {
		return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${e}'`;
	},
	"This object has been frozen and should not be mutated",
	function(e) {
		return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + e;
	},
	"An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
	"Immer forbids circular references",
	"The first or second argument to `produce` must be a function",
	"The third argument to `produce` must be a function or undefined",
	"First argument to `createDraft` must be a plain object, an array, or an immerable object",
	"First argument to `finishDraft` must be a draft returned by `createDraft`",
	function(e) {
		return `'current' expects a draft, got: ${e}`;
	},
	"Object.defineProperty() cannot be used on an Immer draft",
	"Object.setPrototypeOf() cannot be used on an Immer draft",
	"Immer only supports deleting array indices",
	"Immer only supports setting array indices and the 'length' property",
	function(e) {
		return `'original' expects a draft, got: ${e}`;
	}
];
function g(e, ...t) {
	if (process.env.NODE_ENV !== "production") {
		let n = et[e], r = F(n) ? n.apply(null, t) : n;
		throw Error(`[Immer] ${r}`);
	}
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var _ = Object, v = _.getPrototypeOf, y = "constructor", b = "prototype", x = "configurable", S = "enumerable", C = "writable", w = "value", T = (e) => !!e && !!e[h];
function E(e) {
	return !e || typeof e != "object" && typeof e != "function" ? !1 : j(e) || rt(e) || !!e[de] || !!e[y]?.[de] || M(e) || N(e);
}
var tt = _[b][y].toString(), nt = /* @__PURE__ */ new WeakMap();
function rt(e) {
	if (!e || !P(e)) return !1;
	let t = v(e);
	if (t === null || t === _[b]) return !0;
	let n = _.hasOwnProperty.call(t, y) && t[y];
	if (n === Object) return !0;
	if (!F(n)) return !1;
	let r = nt.get(n);
	return r === void 0 && (r = Function.toString.call(n), nt.set(n, r)), r === tt;
}
function D(e, t, n = !0) {
	let r = O(e);
	if (r === 0) {
		let r = n ? Reflect.ownKeys(e) : _.keys(e);
		for (let n = 0; n < r.length; n++) {
			let i = r[n];
			t(i, e[i], e);
		}
	} else if (r === 1) for (let n = 0; n < e.length; n++) t(n, e[n], e);
	else e.forEach((n, r) => t(r, n, e));
}
function O(e) {
	let t = e[h];
	return t ? t.type_ : j(e) ? 1 : M(e) ? 2 : N(e) ? 3 : 0;
}
var it = (e, t, n = O(e)) => n === 2 ? e.has(t) : _[b].hasOwnProperty.call(e, t), k = (e, t, n = O(e)) => n === 2 ? e.get(t) : e[t], A = (e, t, n, r = O(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
}, j = Array.isArray, M = (e) => e instanceof Map, N = (e) => e instanceof Set, P = (e) => typeof e == "object", F = (e) => typeof e == "function", at = (e) => typeof e == "boolean", ot = (e) => P(e) ? e?.[h] : null, I = (e) => e.copy_ || e.base_, st = (e) => {
	let t = ot(e);
	return t ? L(t) : e;
}, L = (e) => e.modified_ ? e.copy_ : e.base_, ct = Array[b][Symbol.iterator];
function lt(e, t) {
	if (M(e)) return new Map(e);
	if (N(e)) return new Set(e);
	if (j(e)) return _.isFrozen(e) && _.getPrototypeOf(e) === Array[b] && e[Symbol.iterator] === ct && (t !== !0 || !e.includes(void 0)) ? [...e] : Array[b].slice.call(e);
	let n = rt(e);
	if (t === !0 || t === "class_only" && !n) {
		let t = v(e), n = t === _[b] || t === null, r = Reflect.ownKeys(e), i = t === _[b] ? {} : _.create(t);
		for (let t = 0; t < r.length; t++) {
			let a = r[t];
			if (a === h) continue;
			let o = _.getOwnPropertyDescriptor(e, a);
			o.get || o.set ? _.defineProperty(i, a, {
				[x]: !0,
				[C]: !0,
				[S]: o[S],
				[w]: e[a]
			}) : n && o[S] && (o[x] || o[C] === !1) && a !== "__proto__" ? i[a] = o[w] : (o[C] === !1 && (o[C] = !0, o[x] = !0), _.defineProperty(i, a, o));
		}
		return i;
	}
	{
		let t = v(e);
		if (t !== null && n) return { ...e };
		let r = _.create(t);
		return _.assign(r, e);
	}
}
function R(e, t = !1) {
	if (!z(e) || !t) return e;
	let n = [e];
	for (; n.length;) {
		let e = n.pop(), t = O(e);
		if (t < 2) {
			let r = t === 0 ? _.keys(e) : void 0, i = r ? r.length : e.length;
			for (let t = 0; t < i; t++) {
				let i = e[r ? r[t] : t];
				i !== null && (typeof i == "object" || typeof i == "function") && z(i) && n.push(i);
			}
		} else e.forEach((e) => {
			e !== null && (typeof e == "object" || typeof e == "function") && z(e) && n.push(e);
		});
	}
	return e;
}
function z(e) {
	return V(e) || T(e) || !E(e) ? !1 : (O(e) > 1 && _.defineProperties(e, {
		set: B,
		add: B,
		clear: B,
		delete: B
	}), _.freeze(e), !0);
}
var B = { [w]: function() {
	g(2);
} };
function V(e) {
	return e === null || !P(e) || _.isFrozen(e);
}
var H = "MapSet", ut = "Patches", dt = "ArrayMethods", U = {};
function W(e) {
	let t = U[e];
	return t || g(0, e), t;
}
var en = (e) => !!U[e], G, K = () => G, tn = (e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	canAutoFreeze_: !0,
	unfinalizedDrafts_: 0,
	handledSet_: void 0,
	processedForPatches_: void 0,
	mapSetPlugin_: en(H) ? W(H) : void 0,
	arrayMethodsPlugin_: en(dt) ? W(dt) : void 0
});
function nn(e, t) {
	t && (e.patchPlugin_ = W(ut), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function rn(e) {
	an(e), e.drafts_.forEach(sn), e.drafts_ = null;
}
function an(e) {
	e === G && (G = e.parent_);
}
var on = (e) => G = tn(G, e);
function sn(e) {
	e.type_ === 0 || e.type_ === 1 ? e.revoke_() : e.revoked_ = !0;
}
function cn(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0].draft_;
	if (e !== void 0 && e !== n) {
		n[h].modified_ && (rn(t), g(4)), E(e) && (e = ln(t, e));
		let { patchPlugin_: r } = t;
		r && r.generateReplacementPatches_(n[h].base_, e, t);
	} else e = ln(t, n);
	return un(t) && (dn(t), R(e, !0)), rn(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === ue ? void 0 : e;
}
function ln(e, t) {
	if (V(t)) return t;
	let n = t[h];
	return n ? q(n, e) ? n.modified_ ? (n.finalized_ || (or(e, n.callbacks_), sr(n, e)), n.copy_) : n.base_ : t : lr(t, e);
}
var un = (e) => !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_;
function dn(e) {
	let t = e.drafts_;
	for (let e = t.length - 1; e >= 0; e--) {
		let n = t[e], { copy_: r } = n;
		if (!n.modified_ || !r || V(r)) continue;
		if (!V(n.base_) || n.type_ === 3) {
			R(r, !0);
			continue;
		}
		let { assigned_: i } = n;
		if (n.type_ === 1 && n.allIndicesReassigned_) {
			if (er(i)) {
				R(r, !0);
				continue;
			}
		} else i && i.forEach((e, t) => {
			e && tr(n, r, t) && R(k(r, t, n.type_), !0);
		});
		R(r);
	}
}
function er(e) {
	for (let [t, n] of e) if (n && t !== "length") return !0;
	return !1;
}
function tr(e, t, n) {
	switch (e.type_) {
		case 2: return !0;
		case 1: return nr(n);
		default: return typeof n == "string" && Object.prototype.propertyIsEnumerable.call(t, n);
	}
}
function nr(e) {
	let t = +e;
	return t >>> 0 === t && "" + t == "" + e;
}
function rr(e) {
	e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var q = (e, t) => e.scope_ === t, ir = [];
function ar(e, t, n, r) {
	let i = I(e), a = e.type_;
	if (r !== void 0 && k(i, r, a) === t) {
		A(i, r, n, a);
		return;
	}
	if (!e.draftLocations_) {
		let t = e.draftLocations_ = /* @__PURE__ */ new Map();
		D(i, (e, n) => {
			if (T(n)) {
				let r = t.get(n) || [];
				r.push(e), t.set(n, r);
			}
		});
	}
	let o = e.draftLocations_.get(t) ?? ir;
	for (let e of o) A(i, e, n, a);
}
function or(e, t) {
	let n = e.drafts_, r = e.mapSetPlugin_;
	for (let e = n.length - 1; e >= 0; e--) {
		let t = n[e];
		r?.fixSetContents(t);
		let i = t.parent_;
		i?.copy_ && t.key_ !== void 0 && ar(i, t.draft_, L(t), t.key_);
	}
	for (; t.length > 0;) t.pop()(e);
	let { patchPlugin_: i } = e;
	for (let t = n.length - 1; t >= 0; t--) {
		let r = n[t];
		r.parent_ && r.key_ !== void 0 ? sr(r, e) : r.modified_ && i && i.generatePatches_(r, [], e);
	}
}
function sr(e, t) {
	if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
		let { patchPlugin_: n } = t;
		if (n) {
			let r = n.getPath(e);
			r && n.generatePatches_(e, r, t);
		}
		rr(e);
	}
}
function cr(e, t, n) {
	let { scope_: r } = e;
	if (T(n)) {
		let i = n[h];
		q(i, r) && i.callbacks_.push(function() {
			Z(e), ar(e, n, L(i), t);
		});
	} else E(n) && e.callbacks_.push(function() {
		let i = I(e);
		e.type_ === 3 ? i.has(n) && lr(n, r) : k(i, t, e.type_) === n && r.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && lr(k(e.copy_, t, e.type_), r, tr(e, e.copy_, t));
	});
}
function lr(e, t, n = !0) {
	if (!t.immer_.autoFreeze_ && t.unfinalizedDrafts_ < 1) return e;
	if (!T(e) && E(e)) {
		let r = t.immer_.shouldUseStrictIteration(), i = n && !r && un(t);
		ur(e, t, i ? void 0 : t.handledSet_ ??= /* @__PURE__ */ new Set(), r, i);
	}
	return e;
}
function ur(e, t, n, r, i) {
	let a = [e];
	for (; a.length;) {
		let e = a.pop();
		if (V(e) || n?.has(e)) continue;
		let o = j(e) ? 1 : v(e) === Object.prototype ? 0 : O(e);
		if (!r && o < 2) {
			let r = o === 0 ? Object.keys(e) : void 0, s = r ? r.length : e.length, c = !1;
			for (let n = 0; n < s; n++) {
				let o = r ? r[n] : n, s = e[o];
				if (s === null || typeof s != "object" && typeof s != "function") continue;
				c = !0;
				let l = s[h];
				if (l) {
					if (q(l, t)) {
						let t = L(l);
						e[o] = t, rr(l), i && !l.modified_ && a.push(t);
					}
				} else (j(s) || v(s) === Object.prototype || E(s)) && a.push(s);
			}
			n && (c || s > 8) && n.add(e), i && Object.freeze(e);
			continue;
		}
		n?.add(e);
		let s = o === 3 ? new Set(e) : e;
		o === 3 && e.clear(), D(s, (n, r) => {
			if (r === null || typeof r != "object" && typeof r != "function") o === 3 && e.add(r);
			else if (T(r)) {
				let s = r[h];
				if (q(s, t)) {
					let t = L(s);
					A(e, n, t, o), rr(s), i && !s.modified_ && a.push(t);
				} else o === 3 && e.add(r);
			} else E(r) && a.push(r), o === 3 && e.add(r);
		}, r), i && R(e);
	}
}
function dr(e, t) {
	let n = j(e), r = {
		type_: +!!n,
		scope_: t ? t.scope_ : K(),
		modified_: !1,
		finalized_: !1,
		assigned_: void 0,
		parent_: t,
		base_: e,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: !1,
		callbacks_: void 0,
		childKey_: void 0,
		childDraft_: void 0
	}, i = r, a = J;
	n && (i = [r], a = Y);
	let { revoke: o, proxy: s } = Proxy.revocable(i, a);
	return r.draft_ = s, r.revoke_ = o, [s, r];
}
var ei = Object.prototype.hasOwnProperty, J = {
	get(e, t) {
		if (t === h) return e;
		let n = e.scope_.arrayMethodsPlugin_, r = e.type_ === 1 && typeof t == "string";
		if (r && n?.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
		let i = I(e);
		if (!ei.call(i, t)) return function(e, t, n) {
			let r = ii(t, n);
			return r ? w in r ? r[w] : r.get?.call(e.draft_) : void 0;
		}(e, i, t);
		let a = i[t];
		if (e.finalized_ || a === null || typeof a != "object" && typeof a != "function" || !E(a) || r && e.operationMethod && n?.isMutatingArrayMethod(e.operationMethod) && function(e) {
			let t = +e;
			return Number.isInteger(t) && String(t) === e;
		}(t)) return a;
		if (a === ni(e.base_, t) || ri(e, t, a)) {
			let n = e.type_ === 1 ? +t : t;
			if (!e.copy_) {
				if (e.childDraft_ === void 0) return e.childKey_ = n, e.childDraft_ = Q(e.scope_, a, e, n);
				if (e.childKey_ === n) return e.childDraft_;
			}
			Z(e);
			let r = Q(e.scope_, a, e, n);
			return e.copy_[n] = r;
		}
		return a;
	},
	has(e, t) {
		return t in I(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(I(e));
	},
	set(e, t, n) {
		let r = I(e), i = ei.call(r, t) ? void 0 : ii(r, t);
		if (i?.set) return i.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = ti(e, t) ?? ni(I(e), t), i = r?.[h];
			if (i && i.base_ === n) return Z(e), e.copy_[t] = n, e.assigned_.delete(t), !0;
			if (function(e, t) {
				return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
			}(n, r) && (n !== void 0 || it(e.base_, t, e.type_))) return !0;
			Z(e), X(e);
		}
		return e.copy_[t] === n && (n !== void 0 || it(e.copy_, t, e.type_)) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = n, e.assigned_.set(t, !0), cr(e, t, n)), !0;
	},
	deleteProperty(e, t) {
		return Z(e), ni(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), X(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = I(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			[C]: !0,
			[x]: e.type_ !== 1 || t !== "length",
			[S]: r[S],
			[w]: ti(e, t) ?? n[t]
		};
	},
	defineProperty() {
		g(11);
	},
	getPrototypeOf(e) {
		return v(e.base_);
	},
	setPrototypeOf() {
		g(12);
	}
}, Y = {
	get(e, t, n) {
		return J.get(e[0], t, n);
	},
	has(e, t) {
		return t in I(e[0]);
	},
	ownKeys(e) {
		return Reflect.ownKeys(I(e[0]));
	},
	getOwnPropertyDescriptor(e, t) {
		return J.getOwnPropertyDescriptor(e[0], t);
	},
	defineProperty() {
		g(11);
	},
	getPrototypeOf(e) {
		return v(e[0].base_);
	},
	setPrototypeOf() {
		g(12);
	}
};
Y.deleteProperty = function(e, t) {
	return process.env.NODE_ENV !== "production" && isNaN(parseInt(t)) && g(13), Y.set.call(this, e, t, void 0);
}, Y.set = function(e, t, n) {
	return process.env.NODE_ENV !== "production" && t !== "length" && isNaN(parseInt(t)) && g(14), J.set.call(this, e[0], t, n, e[0]);
};
function ti(e, t) {
	if (e.copy_ || e.childDraft_ === void 0) return;
	let n = e.type_ === 1 ? +t : t;
	return e.childKey_ === n ? e.childDraft_ : void 0;
}
function ni(e, t) {
	let n = e[h];
	return n ? ti(n, t) ?? I(n)[t] : e[t];
}
function ri(e, t, n) {
	if (e.type_ !== 1 || !e.allIndicesReassigned_ || !E(n) || n[h]) return !1;
	let r = e;
	return (r.baseRefs_ ??= new Set(r.base_)).has(n);
}
function ii(e, t) {
	if (!(t in e)) return;
	let n = v(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = v(n);
	}
}
function X(e) {
	let t = e;
	for (; t && !t.modified_;) {
		t.modified_ = !0;
		let e = t.parent_;
		e && !e.copy_ && e.type_ < 2 && Z(e), t = e;
	}
}
function Z(e) {
	if (!e.copy_) {
		e.assigned_ = /* @__PURE__ */ new Map(), e.copy_ = lt(e.base_, e.scope_.immer_.useStrictShallowCopy_);
		let t = e.childDraft_;
		if (t !== void 0) {
			let n = e;
			e.copy_[n.childKey_] = t, n.childKey_ = n.childDraft_ = void 0;
		}
	}
}
var ai = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, n) => {
			if (F(e) && !F(t)) {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			F(t) || g(6), n !== void 0 && !F(n) && g(7);
			let r;
			if (E(e)) {
				let i = on(this), a = Q(i, e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? rn(i) : an(i);
				}
				return nn(i, n), cn(r, i);
			}
			if (!e || !P(e)) {
				if ((r = t(e)) === void 0 && (r = e), r === ue && (r = void 0), this.autoFreeze_ && R(r, !0), n) {
					let t = [], i = [];
					W(ut).generateReplacementPatches_(e, r, {
						patches_: t,
						inversePatches_: i
					}), n(t, i);
				}
				return r;
			}
			g(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (F(e)) return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, at(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze);
		let t = e?.useStrictShallowCopy;
		(at(t) || t === "class_only") && this.setUseStrictShallowCopy(t), at(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		E(e) || g(8), T(e) && (e = oi(e));
		let t = on(this), n = Q(t, e, void 0);
		return n[h].isManual_ = !0, an(t), n;
	}
	finishDraft(e, t) {
		let n = e && e[h];
		n && n.isManual_ || g(9);
		let { scope_: r } = n;
		return nn(r, t), cn(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = W(ut).applyPatches_;
		return T(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function Q(e, t, n, r) {
	let [i, a] = M(t) ? W(H).proxyMap_(t, n) : N(t) ? W(H).proxySet_(t, n) : dr(t, n);
	return (n?.scope_ ?? K()).drafts_.push(a), a.callbacks_ = n?.callbacks_ ?? [], a.key_ = r, i;
}
function oi(e) {
	return T(e) || g(10, e), si(e);
}
function si(e) {
	if (!E(e) || V(e)) return e;
	let t = e[h], n, r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		t.finalized_ = !0, n = lt(t.type_ === 3 ? e : t.copy_, t.scope_.immer_.useStrictShallowCopy_), r = t.scope_.immer_.shouldUseStrictIteration();
	} else n = lt(e, !0);
	let i = n, a = N(n);
	a && (n = /* @__PURE__ */ new Set());
	let o = t && !a ? t.base_ : void 0;
	return D(i, (e, r) => {
		if (o !== void 0 && r === k(o, e, t.type_)) return;
		let i = si(r);
		(a || i !== r) && A(n, e, i);
	}, r), t && (t.finalized_ = !1), n;
}
var ci = globalThis.Iterator, li = typeof ci?.from == "function";
function ui() {
	class e extends Map {
		constructor(e, t) {
			super(), this[h] = {
				type_: 2,
				parent_: t,
				scope_: t ? t.scope_ : K(),
				modified_: !1,
				finalized_: !1,
				copy_: void 0,
				assigned_: void 0,
				base_: e,
				draft_: this,
				isManual_: !1,
				revoked_: !1,
				callbacks_: []
			};
		}
		get size() {
			let e = this[h];
			return a(e), I(e).size;
		}
		has(e) {
			let t = this[h];
			return a(t), I(t).has(e);
		}
		set(e, t) {
			let r = this[h];
			return a(r), I(r).has(e) && I(r).get(e) === t || (n(r), X(r), r.assigned_.set(e, !0), r.copy_.set(e, t), r.assigned_.set(e, !0), cr(r, e, t)), this;
		}
		delete(e) {
			if (!this.has(e)) return !1;
			let t = this[h];
			return a(t), n(t), X(t), t.base_.has(e) ? t.assigned_.set(e, !1) : t.assigned_.delete(e), t.copy_.delete(e), !0;
		}
		clear() {
			let e = this[h];
			a(e), I(e).size && (n(e), X(e), e.assigned_ = /* @__PURE__ */ new Map(), D(e.base_, (t) => {
				e.assigned_.set(t, !1);
			}), e.copy_.clear());
		}
		forEach(e, t) {
			let r = this[h];
			a(r), n(r), I(r).forEach((n, r, i) => {
				e.call(t, this.get(r), r, this);
			});
		}
		get(e) {
			let t = this[h];
			a(t);
			let r = I(t).get(e);
			if (t.finalized_ || !E(r) || r !== t.base_.get(e)) return r;
			let i = Q(t.scope_, r, t, e);
			return n(t), t.copy_.set(e, i), i;
		}
		keys() {
			let e = this[h];
			return a(e), n(e), I(e).keys();
		}
		values() {
			let e = this.keys();
			return t({ next: () => {
				let t = e.next();
				return t.done ? t : {
					done: !1,
					value: this.get(t.value)
				};
			} });
		}
		entries() {
			let e = this.keys();
			return t({ next: () => {
				let t = e.next();
				if (t.done) return t;
				let n = this.get(t.value);
				return {
					done: !1,
					value: [t.value, n]
				};
			} });
		}
		[Symbol.iterator]() {
			return this.entries();
		}
	}
	function t(e) {
		if (li) return ci.from(e);
		let t = {
			...e,
			[Symbol.iterator]: () => t
		};
		return t;
	}
	function n(e) {
		e.copy_ ||= (e.assigned_ = /* @__PURE__ */ new Map(), new Map(e.base_));
	}
	class r extends Set {
		constructor(e, t) {
			super(), this[h] = {
				type_: 3,
				parent_: t,
				scope_: t ? t.scope_ : K(),
				modified_: !1,
				finalized_: !1,
				copy_: void 0,
				base_: e,
				draft_: this,
				drafts_: /* @__PURE__ */ new Map(),
				revoked_: !1,
				isManual_: !1,
				assigned_: void 0,
				callbacks_: []
			};
		}
		get size() {
			let e = this[h];
			return a(e), I(e).size;
		}
		has(e) {
			let t = this[h];
			return a(t), t.copy_ ? !!(t.copy_.has(e) || t.drafts_.has(e) && t.copy_.has(t.drafts_.get(e))) : t.base_.has(e);
		}
		add(e) {
			let t = this[h];
			return a(t), this.has(e) || (i(t), X(t), t.copy_.add(e), cr(t, e, e)), this;
		}
		delete(e) {
			if (!this.has(e)) return !1;
			let t = this[h];
			return a(t), i(t), X(t), t.copy_.delete(e) || (t.drafts_.has(e) ? t.copy_.delete(t.drafts_.get(e)) : 
			/* istanbul ignore next */
			!1);
		}
		clear() {
			let e = this[h];
			a(e), I(e).size && (i(e), X(e), e.copy_.clear());
		}
		values() {
			let e = this[h];
			return a(e), i(e), e.copy_.values();
		}
		entries() {
			let e = this[h];
			return a(e), i(e), e.copy_.entries();
		}
		keys() {
			return this.values();
		}
		[Symbol.iterator]() {
			return this.values();
		}
		forEach(e, t) {
			let n = this.values(), r = n.next();
			for (; !r.done;) e.call(t, r.value, r.value, this), r = n.next();
		}
	}
	function i(e) {
		e.copy_ || (e.copy_ = /* @__PURE__ */ new Set(), e.base_.forEach((t) => {
			if (E(t)) {
				let n = Q(e.scope_, t, e, t);
				e.drafts_.set(t, n), e.copy_.add(n);
			} else e.copy_.add(t);
		}));
	}
	function a(e) {
		e.revoked_ && g(3, JSON.stringify(I(e)));
	}
	{
		let t = H;
		U[t] || (U[t] = {
			proxyMap_: function(t, n) {
				let r = new e(t, n);
				return [r, r[h]];
			},
			proxySet_: function(e, t) {
				let n = new r(e, t);
				return [n, n[h]];
			},
			fixSetContents: function(e) {
				if (e.type_ === 3 && e.copy_) {
					let t = new Set(e.copy_);
					e.copy_.clear(), t.forEach((t) => {
						e.copy_.add(st(t));
					});
				}
			}
		});
	}
}
var di = new ai().produce, ea = (e, t, n) => e >= t && e <= n;
function ta(e, t) {
	return Object.keys(e).reduce((n, r) => t(e[r], r, e) ? n.concat(e[r]) : n, []);
}
var na = (e) => (t) => !e.has(t) && e.add(t), ra = (e, t) => e.reduce((e, n) => ({
	...e,
	[n]: t[n]
}), {}), ia = (e, t) => Object.keys(t).filter((t) => !e.includes(t)).reduce((e, n) => ({
	...e,
	[n]: t[n]
}), {}), aa = (e) => e instanceof Array ? e : [e], $ = e((e, t) => ({
	solvers: {},
	version: 0,
	keys: () => Object.keys(t().solvers),
	set: (t) => e(di(t))
})), oa = (e) => (t) => {
	let n = t || new e();
	$.getState().set((e) => {
		e.solvers[n.uuid] = n;
	}), m("MARK_DIRTY", void 0);
}, sa = (e) => {
	$.getState().set((t) => {
		t.solvers = ia([e], t.solvers);
	}), m("MARK_DIRTY", void 0);
}, ca = ({ uuid: e, property: t, value: n }) => {
	let r = $.getState().solvers[e];
	r && (r[t] = n), $.getState().set((e) => {
		e.version++;
	}), m("MARK_DIRTY", void 0);
}, la = ({ uuid: e, method: t, args: n, isAsync: r }) => {
	try {
		let i = $.getState().solvers[e], a = i[t].bind(i);
		r ? a(n).catch(console.error) : a(n);
	} catch (e) {
		console.error(e);
	}
}, ua = () => Object.keys($.getState().solvers), da = Promise.resolve(), eo = (e) => {
	da = e;
}, to = () => da, no = () => {
	let { solvers: e } = $.getState();
	Object.values(e).forEach((e) => {
		try {
			typeof e.dispose == "function" && e.dispose();
		} catch (e) {
			console.warn("[SolverStore] Error disposing solver:", e);
		}
	}), $.setState({
		solvers: {},
		version: 0
	}), console.log("[SolverStore] Reset complete");
}, ro = /* @__PURE__ */ c(((e, t, n) => {
	var r;
	(function(t, n) {
		typeof r == "function" && r.amd ? r([], n) : e === void 0 ? (n(), t.FileSaver = { exports: {} }.exports) : n();
	})(n, function() {
		function e(e, t) {
			return t === void 0 ? t = { autoBom: !1 } : typeof t != "object" && (console.warn("Deprecated: Expected third argument to be a object"), t = { autoBom: !t }), t.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
		}
		function n(e, t, n) {
			var r = new XMLHttpRequest();
			r.open("GET", e), r.responseType = "blob", r.onload = function() {
				s(r.response, t, n);
			}, r.onerror = function() {
				console.error("could not download file");
			}, r.send();
		}
		function r(e) {
			var t = new XMLHttpRequest();
			t.open("HEAD", e, !1);
			try {
				t.send();
			} catch {}
			return 200 <= t.status && 299 >= t.status;
		}
		function i(e) {
			try {
				e.dispatchEvent(new MouseEvent("click"));
			} catch {
				var t = document.createEvent("MouseEvents");
				t.initMouseEvent("click", !0, !0, window, 0, 0, 0, 80, 20, !1, !1, !1, !1, 0, null), e.dispatchEvent(t);
			}
		}
		var a = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : void 0, o = a.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent), s = a.saveAs || (typeof window != "object" || window !== a ? function() {} : "download" in HTMLAnchorElement.prototype && !o ? function(e, t, o) {
			var s = a.URL || a.webkitURL, c = document.createElement("a");
			t = t || e.name || "download", c.download = t, c.rel = "noopener", typeof e == "string" ? (c.href = e, c.origin === location.origin ? i(c) : r(c.href) ? n(e, t, o) : i(c, c.target = "_blank")) : (c.href = s.createObjectURL(e), setTimeout(function() {
				s.revokeObjectURL(c.href);
			}, 4e4), setTimeout(function() {
				i(c);
			}, 0));
		} : "msSaveOrOpenBlob" in navigator ? function(t, a, o) {
			if (a = a || t.name || "download", typeof t != "string") navigator.msSaveOrOpenBlob(e(t, o), a);
			else if (r(t)) n(t, a, o);
			else {
				var s = document.createElement("a");
				s.href = t, s.target = "_blank", setTimeout(function() {
					i(s);
				});
			}
		} : function(e, t, r, i) {
			if ((i ||= open("", "_blank")) && (i.document.title = i.document.body.innerText = "downloading..."), typeof e == "string") return n(e, t, r);
			var s = e.type === "application/octet-stream", c = /constructor/i.test(a.HTMLElement) || a.safari, l = /CriOS\/[\d]+/.test(navigator.userAgent);
			if ((l || s && c || o) && typeof FileReader < "u") {
				var u = new FileReader();
				u.onloadend = function() {
					var e = u.result;
					e = l ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), i ? i.location.href = e : location = e, i = null;
				}, u.readAsDataURL(e);
			} else {
				var ee = a.URL || a.webkitURL, d = ee.createObjectURL(e);
				i ? i.location = d : location.href = d, i = null, setTimeout(function() {
					ee.revokeObjectURL(d);
				}, 4e4);
			}
		});
		a.saveAs = s.saveAs = s, t !== void 0 && (t.exports = s);
	});
}));
export { d as A, ce as C, s as D, c as E, l as O, oe as S, ie as T, ui as _, sa as a, m as b, eo as c, na as d, ea as f, ra as g, ia as h, ua as i, ee as j, te as k, $ as l, ta as m, oa as n, no as o, aa as p, la as r, ca as s, ro as t, to as u, di as v, le as w, p as x, se as y };

//# sourceMappingURL=FileSaver.min-Dp5aJw_v.mjs.map