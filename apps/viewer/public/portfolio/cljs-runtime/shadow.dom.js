goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_36586 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_36586(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_36588 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_36588(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__35469 = coll;
var G__35470 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__35469,G__35470) : shadow.dom.lazy_native_coll_seq.call(null, G__35469,G__35470));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null, );
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__35550 = arguments.length;
switch (G__35550) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__35574 = arguments.length;
switch (G__35574) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__35609 = arguments.length;
switch (G__35609) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__35622 = arguments.length;
switch (G__35622) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__35635 = arguments.length;
switch (G__35635) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__35638 = arguments.length;
switch (G__35638) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
}));
}catch (e35643){if((e35643 instanceof Object)){
var e = e35643;
return console.log("didnt support attachEvent",el,e);
} else {
throw e35643;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__35656 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__35657 = null;
var count__35658 = (0);
var i__35659 = (0);
while(true){
if((i__35659 < count__35658)){
var el = chunk__35657.cljs$core$IIndexed$_nth$arity$2(null, i__35659);
var handler_36599__$1 = ((function (seq__35656,chunk__35657,count__35658,i__35659,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__35656,chunk__35657,count__35658,i__35659,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_36599__$1);


var G__36600 = seq__35656;
var G__36601 = chunk__35657;
var G__36602 = count__35658;
var G__36603 = (i__35659 + (1));
seq__35656 = G__36600;
chunk__35657 = G__36601;
count__35658 = G__36602;
i__35659 = G__36603;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__35656);
if(temp__5823__auto__){
var seq__35656__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__35656__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__35656__$1);
var G__36604 = cljs.core.chunk_rest(seq__35656__$1);
var G__36605 = c__5525__auto__;
var G__36606 = cljs.core.count(c__5525__auto__);
var G__36607 = (0);
seq__35656 = G__36604;
chunk__35657 = G__36605;
count__35658 = G__36606;
i__35659 = G__36607;
continue;
} else {
var el = cljs.core.first(seq__35656__$1);
var handler_36608__$1 = ((function (seq__35656,chunk__35657,count__35658,i__35659,el,seq__35656__$1,temp__5823__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__35656,chunk__35657,count__35658,i__35659,el,seq__35656__$1,temp__5823__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_36608__$1);


var G__36609 = cljs.core.next(seq__35656__$1);
var G__36610 = null;
var G__36611 = (0);
var G__36612 = (0);
seq__35656 = G__36609;
chunk__35657 = G__36610;
count__35658 = G__36611;
i__35659 = G__36612;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__35676 = arguments.length;
switch (G__35676) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__35690 = cljs.core.seq(events);
var chunk__35691 = null;
var count__35692 = (0);
var i__35693 = (0);
while(true){
if((i__35693 < count__35692)){
var vec__35700 = chunk__35691.cljs$core$IIndexed$_nth$arity$2(null, i__35693);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35700,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35700,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__36614 = seq__35690;
var G__36615 = chunk__35691;
var G__36616 = count__35692;
var G__36617 = (i__35693 + (1));
seq__35690 = G__36614;
chunk__35691 = G__36615;
count__35692 = G__36616;
i__35693 = G__36617;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__35690);
if(temp__5823__auto__){
var seq__35690__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__35690__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__35690__$1);
var G__36620 = cljs.core.chunk_rest(seq__35690__$1);
var G__36621 = c__5525__auto__;
var G__36622 = cljs.core.count(c__5525__auto__);
var G__36623 = (0);
seq__35690 = G__36620;
chunk__35691 = G__36621;
count__35692 = G__36622;
i__35693 = G__36623;
continue;
} else {
var vec__35705 = cljs.core.first(seq__35690__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35705,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35705,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__36624 = cljs.core.next(seq__35690__$1);
var G__36625 = null;
var G__36626 = (0);
var G__36627 = (0);
seq__35690 = G__36624;
chunk__35691 = G__36625;
count__35692 = G__36626;
i__35693 = G__36627;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__35709 = cljs.core.seq(styles);
var chunk__35710 = null;
var count__35711 = (0);
var i__35712 = (0);
while(true){
if((i__35712 < count__35711)){
var vec__35725 = chunk__35710.cljs$core$IIndexed$_nth$arity$2(null, i__35712);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35725,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35725,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__36628 = seq__35709;
var G__36629 = chunk__35710;
var G__36630 = count__35711;
var G__36631 = (i__35712 + (1));
seq__35709 = G__36628;
chunk__35710 = G__36629;
count__35711 = G__36630;
i__35712 = G__36631;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__35709);
if(temp__5823__auto__){
var seq__35709__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__35709__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__35709__$1);
var G__36632 = cljs.core.chunk_rest(seq__35709__$1);
var G__36633 = c__5525__auto__;
var G__36634 = cljs.core.count(c__5525__auto__);
var G__36635 = (0);
seq__35709 = G__36632;
chunk__35710 = G__36633;
count__35711 = G__36634;
i__35712 = G__36635;
continue;
} else {
var vec__35734 = cljs.core.first(seq__35709__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35734,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__36636 = cljs.core.next(seq__35709__$1);
var G__36637 = null;
var G__36638 = (0);
var G__36639 = (0);
seq__35709 = G__36636;
chunk__35710 = G__36637;
count__35711 = G__36638;
i__35712 = G__36639;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__35744_36640 = key;
var G__35744_36641__$1 = (((G__35744_36640 instanceof cljs.core.Keyword))?G__35744_36640.fqn:null);
switch (G__35744_36641__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_36643 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_36643,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_36643,"aria-");
}
})())){
el.setAttribute(ks_36643,value);
} else {
(el[ks_36643] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__35848){
var map__35850 = p__35848;
var map__35850__$1 = cljs.core.__destructure_map(map__35850);
var props = map__35850__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35850__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__35851 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35851,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35851,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35851,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__35854 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__35854,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__35854;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__35857 = arguments.length;
switch (G__35857) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5823__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5823__auto__)){
var n = temp__5823__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__35863){
var vec__35864 = p__35863;
var seq__35865 = cljs.core.seq(vec__35864);
var first__35866 = cljs.core.first(seq__35865);
var seq__35865__$1 = cljs.core.next(seq__35865);
var nn = first__35866;
var first__35866__$1 = cljs.core.first(seq__35865__$1);
var seq__35865__$2 = cljs.core.next(seq__35865__$1);
var np = first__35866__$1;
var nc = seq__35865__$2;
var node = vec__35864;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__35867 = nn;
var G__35868 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__35867,G__35868) : create_fn.call(null, G__35867,G__35868));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null, nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__35872 = nn;
var G__35873 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__35872,G__35873) : create_fn.call(null, G__35872,G__35873));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__35874 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35874,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__35874,(1),null);
var seq__35877_36648 = cljs.core.seq(node_children);
var chunk__35878_36649 = null;
var count__35879_36650 = (0);
var i__35880_36651 = (0);
while(true){
if((i__35880_36651 < count__35879_36650)){
var child_struct_36652 = chunk__35878_36649.cljs$core$IIndexed$_nth$arity$2(null, i__35880_36651);
var children_36653 = shadow.dom.dom_node(child_struct_36652);
if(cljs.core.seq_QMARK_(children_36653)){
var seq__35907_36654 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_36653));
var chunk__35909_36655 = null;
var count__35910_36656 = (0);
var i__35911_36657 = (0);
while(true){
if((i__35911_36657 < count__35910_36656)){
var child_36658 = chunk__35909_36655.cljs$core$IIndexed$_nth$arity$2(null, i__35911_36657);
if(cljs.core.truth_(child_36658)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_36658);


var G__36659 = seq__35907_36654;
var G__36660 = chunk__35909_36655;
var G__36661 = count__35910_36656;
var G__36662 = (i__35911_36657 + (1));
seq__35907_36654 = G__36659;
chunk__35909_36655 = G__36660;
count__35910_36656 = G__36661;
i__35911_36657 = G__36662;
continue;
} else {
var G__36663 = seq__35907_36654;
var G__36664 = chunk__35909_36655;
var G__36665 = count__35910_36656;
var G__36666 = (i__35911_36657 + (1));
seq__35907_36654 = G__36663;
chunk__35909_36655 = G__36664;
count__35910_36656 = G__36665;
i__35911_36657 = G__36666;
continue;
}
} else {
var temp__5823__auto___36667 = cljs.core.seq(seq__35907_36654);
if(temp__5823__auto___36667){
var seq__35907_36668__$1 = temp__5823__auto___36667;
if(cljs.core.chunked_seq_QMARK_(seq__35907_36668__$1)){
var c__5525__auto___36669 = cljs.core.chunk_first(seq__35907_36668__$1);
var G__36670 = cljs.core.chunk_rest(seq__35907_36668__$1);
var G__36671 = c__5525__auto___36669;
var G__36672 = cljs.core.count(c__5525__auto___36669);
var G__36673 = (0);
seq__35907_36654 = G__36670;
chunk__35909_36655 = G__36671;
count__35910_36656 = G__36672;
i__35911_36657 = G__36673;
continue;
} else {
var child_36674 = cljs.core.first(seq__35907_36668__$1);
if(cljs.core.truth_(child_36674)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_36674);


var G__36676 = cljs.core.next(seq__35907_36668__$1);
var G__36677 = null;
var G__36678 = (0);
var G__36679 = (0);
seq__35907_36654 = G__36676;
chunk__35909_36655 = G__36677;
count__35910_36656 = G__36678;
i__35911_36657 = G__36679;
continue;
} else {
var G__36680 = cljs.core.next(seq__35907_36668__$1);
var G__36681 = null;
var G__36682 = (0);
var G__36683 = (0);
seq__35907_36654 = G__36680;
chunk__35909_36655 = G__36681;
count__35910_36656 = G__36682;
i__35911_36657 = G__36683;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_36653);
}


var G__36684 = seq__35877_36648;
var G__36685 = chunk__35878_36649;
var G__36686 = count__35879_36650;
var G__36687 = (i__35880_36651 + (1));
seq__35877_36648 = G__36684;
chunk__35878_36649 = G__36685;
count__35879_36650 = G__36686;
i__35880_36651 = G__36687;
continue;
} else {
var temp__5823__auto___36688 = cljs.core.seq(seq__35877_36648);
if(temp__5823__auto___36688){
var seq__35877_36689__$1 = temp__5823__auto___36688;
if(cljs.core.chunked_seq_QMARK_(seq__35877_36689__$1)){
var c__5525__auto___36690 = cljs.core.chunk_first(seq__35877_36689__$1);
var G__36691 = cljs.core.chunk_rest(seq__35877_36689__$1);
var G__36692 = c__5525__auto___36690;
var G__36693 = cljs.core.count(c__5525__auto___36690);
var G__36694 = (0);
seq__35877_36648 = G__36691;
chunk__35878_36649 = G__36692;
count__35879_36650 = G__36693;
i__35880_36651 = G__36694;
continue;
} else {
var child_struct_36695 = cljs.core.first(seq__35877_36689__$1);
var children_36696 = shadow.dom.dom_node(child_struct_36695);
if(cljs.core.seq_QMARK_(children_36696)){
var seq__35938_36698 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_36696));
var chunk__35940_36699 = null;
var count__35941_36700 = (0);
var i__35942_36701 = (0);
while(true){
if((i__35942_36701 < count__35941_36700)){
var child_36702 = chunk__35940_36699.cljs$core$IIndexed$_nth$arity$2(null, i__35942_36701);
if(cljs.core.truth_(child_36702)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_36702);


var G__36703 = seq__35938_36698;
var G__36704 = chunk__35940_36699;
var G__36705 = count__35941_36700;
var G__36706 = (i__35942_36701 + (1));
seq__35938_36698 = G__36703;
chunk__35940_36699 = G__36704;
count__35941_36700 = G__36705;
i__35942_36701 = G__36706;
continue;
} else {
var G__36707 = seq__35938_36698;
var G__36708 = chunk__35940_36699;
var G__36709 = count__35941_36700;
var G__36710 = (i__35942_36701 + (1));
seq__35938_36698 = G__36707;
chunk__35940_36699 = G__36708;
count__35941_36700 = G__36709;
i__35942_36701 = G__36710;
continue;
}
} else {
var temp__5823__auto___36711__$1 = cljs.core.seq(seq__35938_36698);
if(temp__5823__auto___36711__$1){
var seq__35938_36712__$1 = temp__5823__auto___36711__$1;
if(cljs.core.chunked_seq_QMARK_(seq__35938_36712__$1)){
var c__5525__auto___36713 = cljs.core.chunk_first(seq__35938_36712__$1);
var G__36714 = cljs.core.chunk_rest(seq__35938_36712__$1);
var G__36715 = c__5525__auto___36713;
var G__36716 = cljs.core.count(c__5525__auto___36713);
var G__36717 = (0);
seq__35938_36698 = G__36714;
chunk__35940_36699 = G__36715;
count__35941_36700 = G__36716;
i__35942_36701 = G__36717;
continue;
} else {
var child_36718 = cljs.core.first(seq__35938_36712__$1);
if(cljs.core.truth_(child_36718)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_36718);


var G__36719 = cljs.core.next(seq__35938_36712__$1);
var G__36720 = null;
var G__36721 = (0);
var G__36722 = (0);
seq__35938_36698 = G__36719;
chunk__35940_36699 = G__36720;
count__35941_36700 = G__36721;
i__35942_36701 = G__36722;
continue;
} else {
var G__36723 = cljs.core.next(seq__35938_36712__$1);
var G__36724 = null;
var G__36725 = (0);
var G__36726 = (0);
seq__35938_36698 = G__36723;
chunk__35940_36699 = G__36724;
count__35941_36700 = G__36725;
i__35942_36701 = G__36726;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_36696);
}


var G__36727 = cljs.core.next(seq__35877_36689__$1);
var G__36728 = null;
var G__36729 = (0);
var G__36730 = (0);
seq__35877_36648 = G__36727;
chunk__35878_36649 = G__36728;
count__35879_36650 = G__36729;
i__35880_36651 = G__36730;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__36066 = cljs.core.seq(node);
var chunk__36067 = null;
var count__36068 = (0);
var i__36069 = (0);
while(true){
if((i__36069 < count__36068)){
var n = chunk__36067.cljs$core$IIndexed$_nth$arity$2(null, i__36069);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__36733 = seq__36066;
var G__36734 = chunk__36067;
var G__36735 = count__36068;
var G__36736 = (i__36069 + (1));
seq__36066 = G__36733;
chunk__36067 = G__36734;
count__36068 = G__36735;
i__36069 = G__36736;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__36066);
if(temp__5823__auto__){
var seq__36066__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__36066__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__36066__$1);
var G__36737 = cljs.core.chunk_rest(seq__36066__$1);
var G__36738 = c__5525__auto__;
var G__36739 = cljs.core.count(c__5525__auto__);
var G__36740 = (0);
seq__36066 = G__36737;
chunk__36067 = G__36738;
count__36068 = G__36739;
i__36069 = G__36740;
continue;
} else {
var n = cljs.core.first(seq__36066__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__36742 = cljs.core.next(seq__36066__$1);
var G__36743 = null;
var G__36744 = (0);
var G__36745 = (0);
seq__36066 = G__36742;
chunk__36067 = G__36743;
count__36068 = G__36744;
i__36069 = G__36745;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__36101 = arguments.length;
switch (G__36101) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__36127 = arguments.length;
switch (G__36127) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__36168 = arguments.length;
switch (G__36168) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___36749 = arguments.length;
var i__5727__auto___36750 = (0);
while(true){
if((i__5727__auto___36750 < len__5726__auto___36749)){
args__5732__auto__.push((arguments[i__5727__auto___36750]));

var G__36751 = (i__5727__auto___36750 + (1));
i__5727__auto___36750 = G__36751;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__36277_36752 = cljs.core.seq(nodes);
var chunk__36278_36753 = null;
var count__36279_36754 = (0);
var i__36280_36755 = (0);
while(true){
if((i__36280_36755 < count__36279_36754)){
var node_36756 = chunk__36278_36753.cljs$core$IIndexed$_nth$arity$2(null, i__36280_36755);
fragment.appendChild(shadow.dom._to_dom(node_36756));


var G__36758 = seq__36277_36752;
var G__36759 = chunk__36278_36753;
var G__36760 = count__36279_36754;
var G__36761 = (i__36280_36755 + (1));
seq__36277_36752 = G__36758;
chunk__36278_36753 = G__36759;
count__36279_36754 = G__36760;
i__36280_36755 = G__36761;
continue;
} else {
var temp__5823__auto___36762 = cljs.core.seq(seq__36277_36752);
if(temp__5823__auto___36762){
var seq__36277_36763__$1 = temp__5823__auto___36762;
if(cljs.core.chunked_seq_QMARK_(seq__36277_36763__$1)){
var c__5525__auto___36764 = cljs.core.chunk_first(seq__36277_36763__$1);
var G__36765 = cljs.core.chunk_rest(seq__36277_36763__$1);
var G__36766 = c__5525__auto___36764;
var G__36767 = cljs.core.count(c__5525__auto___36764);
var G__36768 = (0);
seq__36277_36752 = G__36765;
chunk__36278_36753 = G__36766;
count__36279_36754 = G__36767;
i__36280_36755 = G__36768;
continue;
} else {
var node_36769 = cljs.core.first(seq__36277_36763__$1);
fragment.appendChild(shadow.dom._to_dom(node_36769));


var G__36770 = cljs.core.next(seq__36277_36763__$1);
var G__36771 = null;
var G__36772 = (0);
var G__36773 = (0);
seq__36277_36752 = G__36770;
chunk__36278_36753 = G__36771;
count__36279_36754 = G__36772;
i__36280_36755 = G__36773;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq36261){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq36261));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__36298_36774 = cljs.core.seq(scripts);
var chunk__36299_36775 = null;
var count__36300_36776 = (0);
var i__36301_36777 = (0);
while(true){
if((i__36301_36777 < count__36300_36776)){
var vec__36318_36779 = chunk__36299_36775.cljs$core$IIndexed$_nth$arity$2(null, i__36301_36777);
var script_tag_36780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36318_36779,(0),null);
var script_body_36781 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36318_36779,(1),null);
eval(script_body_36781);


var G__36783 = seq__36298_36774;
var G__36784 = chunk__36299_36775;
var G__36785 = count__36300_36776;
var G__36786 = (i__36301_36777 + (1));
seq__36298_36774 = G__36783;
chunk__36299_36775 = G__36784;
count__36300_36776 = G__36785;
i__36301_36777 = G__36786;
continue;
} else {
var temp__5823__auto___36789 = cljs.core.seq(seq__36298_36774);
if(temp__5823__auto___36789){
var seq__36298_36790__$1 = temp__5823__auto___36789;
if(cljs.core.chunked_seq_QMARK_(seq__36298_36790__$1)){
var c__5525__auto___36791 = cljs.core.chunk_first(seq__36298_36790__$1);
var G__36792 = cljs.core.chunk_rest(seq__36298_36790__$1);
var G__36793 = c__5525__auto___36791;
var G__36794 = cljs.core.count(c__5525__auto___36791);
var G__36795 = (0);
seq__36298_36774 = G__36792;
chunk__36299_36775 = G__36793;
count__36300_36776 = G__36794;
i__36301_36777 = G__36795;
continue;
} else {
var vec__36323_36796 = cljs.core.first(seq__36298_36790__$1);
var script_tag_36797 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36323_36796,(0),null);
var script_body_36798 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36323_36796,(1),null);
eval(script_body_36798);


var G__36799 = cljs.core.next(seq__36298_36790__$1);
var G__36800 = null;
var G__36801 = (0);
var G__36802 = (0);
seq__36298_36774 = G__36799;
chunk__36299_36775 = G__36800;
count__36300_36776 = G__36801;
i__36301_36777 = G__36802;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__36340){
var vec__36341 = p__36340;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36341,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36341,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__36354 = arguments.length;
switch (G__36354) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__36376 = cljs.core.seq(style_keys);
var chunk__36377 = null;
var count__36378 = (0);
var i__36379 = (0);
while(true){
if((i__36379 < count__36378)){
var it = chunk__36377.cljs$core$IIndexed$_nth$arity$2(null, i__36379);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__36809 = seq__36376;
var G__36810 = chunk__36377;
var G__36811 = count__36378;
var G__36812 = (i__36379 + (1));
seq__36376 = G__36809;
chunk__36377 = G__36810;
count__36378 = G__36811;
i__36379 = G__36812;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__36376);
if(temp__5823__auto__){
var seq__36376__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__36376__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__36376__$1);
var G__36813 = cljs.core.chunk_rest(seq__36376__$1);
var G__36814 = c__5525__auto__;
var G__36815 = cljs.core.count(c__5525__auto__);
var G__36816 = (0);
seq__36376 = G__36813;
chunk__36377 = G__36814;
count__36378 = G__36815;
i__36379 = G__36816;
continue;
} else {
var it = cljs.core.first(seq__36376__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__36817 = cljs.core.next(seq__36376__$1);
var G__36818 = null;
var G__36819 = (0);
var G__36820 = (0);
seq__36376 = G__36817;
chunk__36377 = G__36818;
count__36378 = G__36819;
i__36379 = G__36820;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k36388,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__36394 = k36388;
var G__36394__$1 = (((G__36394 instanceof cljs.core.Keyword))?G__36394.fqn:null);
switch (G__36394__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k36388,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__36395){
var vec__36396 = p__36395;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36396,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36396,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__36387){
var self__ = this;
var G__36387__$1 = this;
return (new cljs.core.RecordIter((0),G__36387__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this36389,other36390){
var self__ = this;
var this36389__$1 = this;
return (((!((other36390 == null)))) && ((((this36389__$1.constructor === other36390.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36389__$1.x,other36390.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36389__$1.y,other36390.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36389__$1.__extmap,other36390.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k36388){
var self__ = this;
var this__5307__auto____$1 = this;
var G__36404 = k36388;
var G__36404__$1 = (((G__36404 instanceof cljs.core.Keyword))?G__36404.fqn:null);
switch (G__36404__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k36388);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__36387){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__36407 = cljs.core.keyword_identical_QMARK_;
var expr__36408 = k__5309__auto__;
if(cljs.core.truth_((pred__36407.cljs$core$IFn$_invoke$arity$2 ? pred__36407.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__36408) : pred__36407.call(null, new cljs.core.Keyword(null,"x","x",2099068185),expr__36408)))){
return (new shadow.dom.Coordinate(G__36387,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__36407.cljs$core$IFn$_invoke$arity$2 ? pred__36407.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__36408) : pred__36407.call(null, new cljs.core.Keyword(null,"y","y",-1757859776),expr__36408)))){
return (new shadow.dom.Coordinate(self__.x,G__36387,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__36387),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__36387){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__36387,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__36391){
var extmap__5342__auto__ = (function (){var G__36411 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__36391,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__36391)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__36411);
} else {
return G__36411;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__36391),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__36391),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k36425,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__36431 = k36425;
var G__36431__$1 = (((G__36431 instanceof cljs.core.Keyword))?G__36431.fqn:null);
switch (G__36431__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k36425,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__36435){
var vec__36436 = p__36435;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36436,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36436,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__36424){
var self__ = this;
var G__36424__$1 = this;
return (new cljs.core.RecordIter((0),G__36424__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this36426,other36427){
var self__ = this;
var this36426__$1 = this;
return (((!((other36427 == null)))) && ((((this36426__$1.constructor === other36427.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36426__$1.w,other36427.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36426__$1.h,other36427.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this36426__$1.__extmap,other36427.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k36425){
var self__ = this;
var this__5307__auto____$1 = this;
var G__36447 = k36425;
var G__36447__$1 = (((G__36447 instanceof cljs.core.Keyword))?G__36447.fqn:null);
switch (G__36447__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k36425);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__36424){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__36448 = cljs.core.keyword_identical_QMARK_;
var expr__36449 = k__5309__auto__;
if(cljs.core.truth_((pred__36448.cljs$core$IFn$_invoke$arity$2 ? pred__36448.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__36449) : pred__36448.call(null, new cljs.core.Keyword(null,"w","w",354169001),expr__36449)))){
return (new shadow.dom.Size(G__36424,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__36448.cljs$core$IFn$_invoke$arity$2 ? pred__36448.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__36449) : pred__36448.call(null, new cljs.core.Keyword(null,"h","h",1109658740),expr__36449)))){
return (new shadow.dom.Size(self__.w,G__36424,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__36424),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__36424){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__36424,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__36428){
var extmap__5342__auto__ = (function (){var G__36459 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__36428,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__36428)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__36459);
} else {
return G__36459;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__36428),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__36428),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__36830 = (i + (1));
var G__36831 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__36830;
ret = G__36831;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__36470){
var vec__36471 = p__36470;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36471,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36471,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__36476 = arguments.length;
switch (G__36476) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5821__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5821__auto__)){
var child = temp__5821__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__36833 = ps;
var G__36834 = (i + (1));
el__$1 = G__36833;
i = G__36834;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null, parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__36483 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36483,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36483,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36483,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__36487_36836 = cljs.core.seq(props);
var chunk__36488_36837 = null;
var count__36489_36838 = (0);
var i__36490_36839 = (0);
while(true){
if((i__36490_36839 < count__36489_36838)){
var vec__36500_36840 = chunk__36488_36837.cljs$core$IIndexed$_nth$arity$2(null, i__36490_36839);
var k_36841 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36500_36840,(0),null);
var v_36842 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36500_36840,(1),null);
el.setAttributeNS((function (){var temp__5823__auto__ = cljs.core.namespace(k_36841);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_36841),v_36842);


var G__36844 = seq__36487_36836;
var G__36845 = chunk__36488_36837;
var G__36846 = count__36489_36838;
var G__36847 = (i__36490_36839 + (1));
seq__36487_36836 = G__36844;
chunk__36488_36837 = G__36845;
count__36489_36838 = G__36846;
i__36490_36839 = G__36847;
continue;
} else {
var temp__5823__auto___36848 = cljs.core.seq(seq__36487_36836);
if(temp__5823__auto___36848){
var seq__36487_36849__$1 = temp__5823__auto___36848;
if(cljs.core.chunked_seq_QMARK_(seq__36487_36849__$1)){
var c__5525__auto___36850 = cljs.core.chunk_first(seq__36487_36849__$1);
var G__36851 = cljs.core.chunk_rest(seq__36487_36849__$1);
var G__36852 = c__5525__auto___36850;
var G__36853 = cljs.core.count(c__5525__auto___36850);
var G__36854 = (0);
seq__36487_36836 = G__36851;
chunk__36488_36837 = G__36852;
count__36489_36838 = G__36853;
i__36490_36839 = G__36854;
continue;
} else {
var vec__36505_36855 = cljs.core.first(seq__36487_36849__$1);
var k_36856 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36505_36855,(0),null);
var v_36857 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36505_36855,(1),null);
el.setAttributeNS((function (){var temp__5823__auto____$1 = cljs.core.namespace(k_36856);
if(cljs.core.truth_(temp__5823__auto____$1)){
var ns = temp__5823__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_36856),v_36857);


var G__36858 = cljs.core.next(seq__36487_36849__$1);
var G__36859 = null;
var G__36860 = (0);
var G__36861 = (0);
seq__36487_36836 = G__36858;
chunk__36488_36837 = G__36859;
count__36489_36838 = G__36860;
i__36490_36839 = G__36861;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null, );
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__36511 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36511,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36511,(1),null);
var seq__36519_36862 = cljs.core.seq(node_children);
var chunk__36521_36863 = null;
var count__36522_36864 = (0);
var i__36523_36865 = (0);
while(true){
if((i__36523_36865 < count__36522_36864)){
var child_struct_36866 = chunk__36521_36863.cljs$core$IIndexed$_nth$arity$2(null, i__36523_36865);
if((!((child_struct_36866 == null)))){
if(typeof child_struct_36866 === 'string'){
var text_36867 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_36867),child_struct_36866].join(''));
} else {
var children_36868 = shadow.dom.svg_node(child_struct_36866);
if(cljs.core.seq_QMARK_(children_36868)){
var seq__36554_36869 = cljs.core.seq(children_36868);
var chunk__36556_36870 = null;
var count__36557_36871 = (0);
var i__36558_36872 = (0);
while(true){
if((i__36558_36872 < count__36557_36871)){
var child_36873 = chunk__36556_36870.cljs$core$IIndexed$_nth$arity$2(null, i__36558_36872);
if(cljs.core.truth_(child_36873)){
node.appendChild(child_36873);


var G__36874 = seq__36554_36869;
var G__36875 = chunk__36556_36870;
var G__36876 = count__36557_36871;
var G__36877 = (i__36558_36872 + (1));
seq__36554_36869 = G__36874;
chunk__36556_36870 = G__36875;
count__36557_36871 = G__36876;
i__36558_36872 = G__36877;
continue;
} else {
var G__36878 = seq__36554_36869;
var G__36879 = chunk__36556_36870;
var G__36880 = count__36557_36871;
var G__36881 = (i__36558_36872 + (1));
seq__36554_36869 = G__36878;
chunk__36556_36870 = G__36879;
count__36557_36871 = G__36880;
i__36558_36872 = G__36881;
continue;
}
} else {
var temp__5823__auto___36882 = cljs.core.seq(seq__36554_36869);
if(temp__5823__auto___36882){
var seq__36554_36883__$1 = temp__5823__auto___36882;
if(cljs.core.chunked_seq_QMARK_(seq__36554_36883__$1)){
var c__5525__auto___36884 = cljs.core.chunk_first(seq__36554_36883__$1);
var G__36885 = cljs.core.chunk_rest(seq__36554_36883__$1);
var G__36886 = c__5525__auto___36884;
var G__36887 = cljs.core.count(c__5525__auto___36884);
var G__36888 = (0);
seq__36554_36869 = G__36885;
chunk__36556_36870 = G__36886;
count__36557_36871 = G__36887;
i__36558_36872 = G__36888;
continue;
} else {
var child_36889 = cljs.core.first(seq__36554_36883__$1);
if(cljs.core.truth_(child_36889)){
node.appendChild(child_36889);


var G__36890 = cljs.core.next(seq__36554_36883__$1);
var G__36891 = null;
var G__36892 = (0);
var G__36893 = (0);
seq__36554_36869 = G__36890;
chunk__36556_36870 = G__36891;
count__36557_36871 = G__36892;
i__36558_36872 = G__36893;
continue;
} else {
var G__36894 = cljs.core.next(seq__36554_36883__$1);
var G__36895 = null;
var G__36896 = (0);
var G__36897 = (0);
seq__36554_36869 = G__36894;
chunk__36556_36870 = G__36895;
count__36557_36871 = G__36896;
i__36558_36872 = G__36897;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_36868);
}
}


var G__36898 = seq__36519_36862;
var G__36899 = chunk__36521_36863;
var G__36900 = count__36522_36864;
var G__36901 = (i__36523_36865 + (1));
seq__36519_36862 = G__36898;
chunk__36521_36863 = G__36899;
count__36522_36864 = G__36900;
i__36523_36865 = G__36901;
continue;
} else {
var G__36902 = seq__36519_36862;
var G__36903 = chunk__36521_36863;
var G__36904 = count__36522_36864;
var G__36905 = (i__36523_36865 + (1));
seq__36519_36862 = G__36902;
chunk__36521_36863 = G__36903;
count__36522_36864 = G__36904;
i__36523_36865 = G__36905;
continue;
}
} else {
var temp__5823__auto___36906 = cljs.core.seq(seq__36519_36862);
if(temp__5823__auto___36906){
var seq__36519_36907__$1 = temp__5823__auto___36906;
if(cljs.core.chunked_seq_QMARK_(seq__36519_36907__$1)){
var c__5525__auto___36908 = cljs.core.chunk_first(seq__36519_36907__$1);
var G__36909 = cljs.core.chunk_rest(seq__36519_36907__$1);
var G__36910 = c__5525__auto___36908;
var G__36911 = cljs.core.count(c__5525__auto___36908);
var G__36912 = (0);
seq__36519_36862 = G__36909;
chunk__36521_36863 = G__36910;
count__36522_36864 = G__36911;
i__36523_36865 = G__36912;
continue;
} else {
var child_struct_36913 = cljs.core.first(seq__36519_36907__$1);
if((!((child_struct_36913 == null)))){
if(typeof child_struct_36913 === 'string'){
var text_36914 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_36914),child_struct_36913].join(''));
} else {
var children_36915 = shadow.dom.svg_node(child_struct_36913);
if(cljs.core.seq_QMARK_(children_36915)){
var seq__36566_36916 = cljs.core.seq(children_36915);
var chunk__36568_36917 = null;
var count__36569_36918 = (0);
var i__36570_36919 = (0);
while(true){
if((i__36570_36919 < count__36569_36918)){
var child_36920 = chunk__36568_36917.cljs$core$IIndexed$_nth$arity$2(null, i__36570_36919);
if(cljs.core.truth_(child_36920)){
node.appendChild(child_36920);


var G__36921 = seq__36566_36916;
var G__36922 = chunk__36568_36917;
var G__36923 = count__36569_36918;
var G__36924 = (i__36570_36919 + (1));
seq__36566_36916 = G__36921;
chunk__36568_36917 = G__36922;
count__36569_36918 = G__36923;
i__36570_36919 = G__36924;
continue;
} else {
var G__36925 = seq__36566_36916;
var G__36926 = chunk__36568_36917;
var G__36927 = count__36569_36918;
var G__36928 = (i__36570_36919 + (1));
seq__36566_36916 = G__36925;
chunk__36568_36917 = G__36926;
count__36569_36918 = G__36927;
i__36570_36919 = G__36928;
continue;
}
} else {
var temp__5823__auto___36929__$1 = cljs.core.seq(seq__36566_36916);
if(temp__5823__auto___36929__$1){
var seq__36566_36930__$1 = temp__5823__auto___36929__$1;
if(cljs.core.chunked_seq_QMARK_(seq__36566_36930__$1)){
var c__5525__auto___36931 = cljs.core.chunk_first(seq__36566_36930__$1);
var G__36932 = cljs.core.chunk_rest(seq__36566_36930__$1);
var G__36933 = c__5525__auto___36931;
var G__36934 = cljs.core.count(c__5525__auto___36931);
var G__36935 = (0);
seq__36566_36916 = G__36932;
chunk__36568_36917 = G__36933;
count__36569_36918 = G__36934;
i__36570_36919 = G__36935;
continue;
} else {
var child_36936 = cljs.core.first(seq__36566_36930__$1);
if(cljs.core.truth_(child_36936)){
node.appendChild(child_36936);


var G__36937 = cljs.core.next(seq__36566_36930__$1);
var G__36938 = null;
var G__36939 = (0);
var G__36940 = (0);
seq__36566_36916 = G__36937;
chunk__36568_36917 = G__36938;
count__36569_36918 = G__36939;
i__36570_36919 = G__36940;
continue;
} else {
var G__36941 = cljs.core.next(seq__36566_36930__$1);
var G__36942 = null;
var G__36943 = (0);
var G__36944 = (0);
seq__36566_36916 = G__36941;
chunk__36568_36917 = G__36942;
count__36569_36918 = G__36943;
i__36570_36919 = G__36944;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_36915);
}
}


var G__36947 = cljs.core.next(seq__36519_36907__$1);
var G__36948 = null;
var G__36949 = (0);
var G__36950 = (0);
seq__36519_36862 = G__36947;
chunk__36521_36863 = G__36948;
count__36522_36864 = G__36949;
i__36523_36865 = G__36950;
continue;
} else {
var G__36951 = cljs.core.next(seq__36519_36907__$1);
var G__36952 = null;
var G__36953 = (0);
var G__36954 = (0);
seq__36519_36862 = G__36951;
chunk__36521_36863 = G__36952;
count__36522_36864 = G__36953;
i__36523_36865 = G__36954;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___36955 = arguments.length;
var i__5727__auto___36956 = (0);
while(true){
if((i__5727__auto___36956 < len__5726__auto___36955)){
args__5732__auto__.push((arguments[i__5727__auto___36956]));

var G__36957 = (i__5727__auto___36956 + (1));
i__5727__auto___36956 = G__36957;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq36582){
var G__36583 = cljs.core.first(seq36582);
var seq36582__$1 = cljs.core.next(seq36582);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__36583,seq36582__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
