goog.provide('dumdom.dom');
/**
 * Creates a virtual DOM element component of the specified type with attributes
 *   and optional children. Returns a function that renders the virtual DOM. This
 *   function expects a vector path and a key that addresses the component.
 */
dumdom.dom.el = (function dumdom$dom$el(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44480 = arguments.length;
var i__5727__auto___44481 = (0);
while(true){
if((i__5727__auto___44481 < len__5726__auto___44480)){
args__5732__auto__.push((arguments[i__5727__auto___44481]));

var G__44482 = (i__5727__auto___44481 + (1));
i__5727__auto___44481 = G__44482;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return dumdom.dom.el.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(dumdom.dom.el.cljs$core$IFn$_invoke$arity$variadic = (function (type,attrs,children){
var el_fn = cljs.core.apply.cljs$core$IFn$_invoke$arity$4(dumdom.element.create,type,attrs,dumdom.element.flatten_seqs(children));
(el_fn.dumdom = true);

return el_fn;
}));

(dumdom.dom.el.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(dumdom.dom.el.cljs$lang$applyTo = (function (seq43886){
var G__43887 = cljs.core.first(seq43886);
var seq43886__$1 = cljs.core.next(seq43886);
var G__43888 = cljs.core.first(seq43886__$1);
var seq43886__$2 = cljs.core.next(seq43886__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43887,G__43888,seq43886__$2);
}));

dumdom.dom.a = (function dumdom$dom$a(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44483 = arguments.length;
var i__5727__auto___44484 = (0);
while(true){
if((i__5727__auto___44484 < len__5726__auto___44483)){
args__5732__auto__.push((arguments[i__5727__auto___44484]));

var G__44485 = (i__5727__auto___44484 + (1));
i__5727__auto___44484 = G__44485;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.a.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.a.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"a",args__43861__auto__);
}));

(dumdom.dom.a.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.a.cljs$lang$applyTo = (function (seq43918){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43918));
}));


dumdom.dom.abbr = (function dumdom$dom$abbr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44486 = arguments.length;
var i__5727__auto___44487 = (0);
while(true){
if((i__5727__auto___44487 < len__5726__auto___44486)){
args__5732__auto__.push((arguments[i__5727__auto___44487]));

var G__44488 = (i__5727__auto___44487 + (1));
i__5727__auto___44487 = G__44488;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.abbr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.abbr.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"abbr",args__43861__auto__);
}));

(dumdom.dom.abbr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.abbr.cljs$lang$applyTo = (function (seq43959){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43959));
}));


dumdom.dom.address = (function dumdom$dom$address(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44489 = arguments.length;
var i__5727__auto___44490 = (0);
while(true){
if((i__5727__auto___44490 < len__5726__auto___44489)){
args__5732__auto__.push((arguments[i__5727__auto___44490]));

var G__44491 = (i__5727__auto___44490 + (1));
i__5727__auto___44490 = G__44491;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.address.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.address.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"address",args__43861__auto__);
}));

(dumdom.dom.address.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.address.cljs$lang$applyTo = (function (seq43969){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43969));
}));


dumdom.dom.area = (function dumdom$dom$area(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44492 = arguments.length;
var i__5727__auto___44493 = (0);
while(true){
if((i__5727__auto___44493 < len__5726__auto___44492)){
args__5732__auto__.push((arguments[i__5727__auto___44493]));

var G__44494 = (i__5727__auto___44493 + (1));
i__5727__auto___44493 = G__44494;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.area.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.area.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"area",args__43861__auto__);
}));

(dumdom.dom.area.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.area.cljs$lang$applyTo = (function (seq43970){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43970));
}));


dumdom.dom.article = (function dumdom$dom$article(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44495 = arguments.length;
var i__5727__auto___44496 = (0);
while(true){
if((i__5727__auto___44496 < len__5726__auto___44495)){
args__5732__auto__.push((arguments[i__5727__auto___44496]));

var G__44497 = (i__5727__auto___44496 + (1));
i__5727__auto___44496 = G__44497;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.article.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.article.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"article",args__43861__auto__);
}));

(dumdom.dom.article.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.article.cljs$lang$applyTo = (function (seq43976){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43976));
}));


dumdom.dom.aside = (function dumdom$dom$aside(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44498 = arguments.length;
var i__5727__auto___44499 = (0);
while(true){
if((i__5727__auto___44499 < len__5726__auto___44498)){
args__5732__auto__.push((arguments[i__5727__auto___44499]));

var G__44500 = (i__5727__auto___44499 + (1));
i__5727__auto___44499 = G__44500;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.aside.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.aside.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"aside",args__43861__auto__);
}));

(dumdom.dom.aside.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.aside.cljs$lang$applyTo = (function (seq43989){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43989));
}));


dumdom.dom.audio = (function dumdom$dom$audio(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44501 = arguments.length;
var i__5727__auto___44502 = (0);
while(true){
if((i__5727__auto___44502 < len__5726__auto___44501)){
args__5732__auto__.push((arguments[i__5727__auto___44502]));

var G__44503 = (i__5727__auto___44502 + (1));
i__5727__auto___44502 = G__44503;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.audio.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.audio.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"audio",args__43861__auto__);
}));

(dumdom.dom.audio.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.audio.cljs$lang$applyTo = (function (seq43993){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43993));
}));


dumdom.dom.b = (function dumdom$dom$b(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44504 = arguments.length;
var i__5727__auto___44505 = (0);
while(true){
if((i__5727__auto___44505 < len__5726__auto___44504)){
args__5732__auto__.push((arguments[i__5727__auto___44505]));

var G__44506 = (i__5727__auto___44505 + (1));
i__5727__auto___44505 = G__44506;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.b.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.b.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"b",args__43861__auto__);
}));

(dumdom.dom.b.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.b.cljs$lang$applyTo = (function (seq44007){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44007));
}));


dumdom.dom.base = (function dumdom$dom$base(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44507 = arguments.length;
var i__5727__auto___44508 = (0);
while(true){
if((i__5727__auto___44508 < len__5726__auto___44507)){
args__5732__auto__.push((arguments[i__5727__auto___44508]));

var G__44509 = (i__5727__auto___44508 + (1));
i__5727__auto___44508 = G__44509;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.base.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.base.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"base",args__43861__auto__);
}));

(dumdom.dom.base.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.base.cljs$lang$applyTo = (function (seq44036){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44036));
}));


dumdom.dom.bdi = (function dumdom$dom$bdi(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44510 = arguments.length;
var i__5727__auto___44511 = (0);
while(true){
if((i__5727__auto___44511 < len__5726__auto___44510)){
args__5732__auto__.push((arguments[i__5727__auto___44511]));

var G__44513 = (i__5727__auto___44511 + (1));
i__5727__auto___44511 = G__44513;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.bdi.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.bdi.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"bdi",args__43861__auto__);
}));

(dumdom.dom.bdi.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.bdi.cljs$lang$applyTo = (function (seq44050){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44050));
}));


dumdom.dom.bdo = (function dumdom$dom$bdo(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44515 = arguments.length;
var i__5727__auto___44516 = (0);
while(true){
if((i__5727__auto___44516 < len__5726__auto___44515)){
args__5732__auto__.push((arguments[i__5727__auto___44516]));

var G__44517 = (i__5727__auto___44516 + (1));
i__5727__auto___44516 = G__44517;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.bdo.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.bdo.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"bdo",args__43861__auto__);
}));

(dumdom.dom.bdo.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.bdo.cljs$lang$applyTo = (function (seq44067){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44067));
}));


dumdom.dom.big = (function dumdom$dom$big(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44518 = arguments.length;
var i__5727__auto___44519 = (0);
while(true){
if((i__5727__auto___44519 < len__5726__auto___44518)){
args__5732__auto__.push((arguments[i__5727__auto___44519]));

var G__44520 = (i__5727__auto___44519 + (1));
i__5727__auto___44519 = G__44520;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.big.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.big.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"big",args__43861__auto__);
}));

(dumdom.dom.big.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.big.cljs$lang$applyTo = (function (seq44079){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44079));
}));


dumdom.dom.blockquote = (function dumdom$dom$blockquote(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44521 = arguments.length;
var i__5727__auto___44522 = (0);
while(true){
if((i__5727__auto___44522 < len__5726__auto___44521)){
args__5732__auto__.push((arguments[i__5727__auto___44522]));

var G__44523 = (i__5727__auto___44522 + (1));
i__5727__auto___44522 = G__44523;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.blockquote.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.blockquote.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"blockquote",args__43861__auto__);
}));

(dumdom.dom.blockquote.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.blockquote.cljs$lang$applyTo = (function (seq44082){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44082));
}));


dumdom.dom.body = (function dumdom$dom$body(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44524 = arguments.length;
var i__5727__auto___44525 = (0);
while(true){
if((i__5727__auto___44525 < len__5726__auto___44524)){
args__5732__auto__.push((arguments[i__5727__auto___44525]));

var G__44527 = (i__5727__auto___44525 + (1));
i__5727__auto___44525 = G__44527;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.body.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.body.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"body",args__43861__auto__);
}));

(dumdom.dom.body.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.body.cljs$lang$applyTo = (function (seq44086){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44086));
}));


dumdom.dom.br = (function dumdom$dom$br(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44528 = arguments.length;
var i__5727__auto___44529 = (0);
while(true){
if((i__5727__auto___44529 < len__5726__auto___44528)){
args__5732__auto__.push((arguments[i__5727__auto___44529]));

var G__44530 = (i__5727__auto___44529 + (1));
i__5727__auto___44529 = G__44530;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.br.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.br.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"br",args__43861__auto__);
}));

(dumdom.dom.br.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.br.cljs$lang$applyTo = (function (seq44096){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44096));
}));


dumdom.dom.button = (function dumdom$dom$button(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44532 = arguments.length;
var i__5727__auto___44533 = (0);
while(true){
if((i__5727__auto___44533 < len__5726__auto___44532)){
args__5732__auto__.push((arguments[i__5727__auto___44533]));

var G__44534 = (i__5727__auto___44533 + (1));
i__5727__auto___44533 = G__44534;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.button.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.button.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"button",args__43861__auto__);
}));

(dumdom.dom.button.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.button.cljs$lang$applyTo = (function (seq44108){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44108));
}));


dumdom.dom.canvas = (function dumdom$dom$canvas(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44536 = arguments.length;
var i__5727__auto___44537 = (0);
while(true){
if((i__5727__auto___44537 < len__5726__auto___44536)){
args__5732__auto__.push((arguments[i__5727__auto___44537]));

var G__44538 = (i__5727__auto___44537 + (1));
i__5727__auto___44537 = G__44538;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.canvas.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.canvas.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"canvas",args__43861__auto__);
}));

(dumdom.dom.canvas.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.canvas.cljs$lang$applyTo = (function (seq44139){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44139));
}));


dumdom.dom.caption = (function dumdom$dom$caption(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44539 = arguments.length;
var i__5727__auto___44540 = (0);
while(true){
if((i__5727__auto___44540 < len__5726__auto___44539)){
args__5732__auto__.push((arguments[i__5727__auto___44540]));

var G__44541 = (i__5727__auto___44540 + (1));
i__5727__auto___44540 = G__44541;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.caption.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.caption.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"caption",args__43861__auto__);
}));

(dumdom.dom.caption.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.caption.cljs$lang$applyTo = (function (seq44149){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44149));
}));


dumdom.dom.cite = (function dumdom$dom$cite(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44543 = arguments.length;
var i__5727__auto___44544 = (0);
while(true){
if((i__5727__auto___44544 < len__5726__auto___44543)){
args__5732__auto__.push((arguments[i__5727__auto___44544]));

var G__44545 = (i__5727__auto___44544 + (1));
i__5727__auto___44544 = G__44545;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.cite.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.cite.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"cite",args__43861__auto__);
}));

(dumdom.dom.cite.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.cite.cljs$lang$applyTo = (function (seq44154){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44154));
}));


dumdom.dom.code = (function dumdom$dom$code(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44546 = arguments.length;
var i__5727__auto___44547 = (0);
while(true){
if((i__5727__auto___44547 < len__5726__auto___44546)){
args__5732__auto__.push((arguments[i__5727__auto___44547]));

var G__44548 = (i__5727__auto___44547 + (1));
i__5727__auto___44547 = G__44548;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.code.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.code.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"code",args__43861__auto__);
}));

(dumdom.dom.code.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.code.cljs$lang$applyTo = (function (seq44155){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44155));
}));


dumdom.dom.col = (function dumdom$dom$col(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44551 = arguments.length;
var i__5727__auto___44552 = (0);
while(true){
if((i__5727__auto___44552 < len__5726__auto___44551)){
args__5732__auto__.push((arguments[i__5727__auto___44552]));

var G__44553 = (i__5727__auto___44552 + (1));
i__5727__auto___44552 = G__44553;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.col.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.col.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"col",args__43861__auto__);
}));

(dumdom.dom.col.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.col.cljs$lang$applyTo = (function (seq44156){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44156));
}));


dumdom.dom.colgroup = (function dumdom$dom$colgroup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44554 = arguments.length;
var i__5727__auto___44555 = (0);
while(true){
if((i__5727__auto___44555 < len__5726__auto___44554)){
args__5732__auto__.push((arguments[i__5727__auto___44555]));

var G__44556 = (i__5727__auto___44555 + (1));
i__5727__auto___44555 = G__44556;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.colgroup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.colgroup.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"colgroup",args__43861__auto__);
}));

(dumdom.dom.colgroup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.colgroup.cljs$lang$applyTo = (function (seq44157){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44157));
}));


dumdom.dom.data = (function dumdom$dom$data(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44557 = arguments.length;
var i__5727__auto___44558 = (0);
while(true){
if((i__5727__auto___44558 < len__5726__auto___44557)){
args__5732__auto__.push((arguments[i__5727__auto___44558]));

var G__44559 = (i__5727__auto___44558 + (1));
i__5727__auto___44558 = G__44559;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.data.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.data.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"data",args__43861__auto__);
}));

(dumdom.dom.data.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.data.cljs$lang$applyTo = (function (seq44158){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44158));
}));


dumdom.dom.datalist = (function dumdom$dom$datalist(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44560 = arguments.length;
var i__5727__auto___44561 = (0);
while(true){
if((i__5727__auto___44561 < len__5726__auto___44560)){
args__5732__auto__.push((arguments[i__5727__auto___44561]));

var G__44562 = (i__5727__auto___44561 + (1));
i__5727__auto___44561 = G__44562;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.datalist.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.datalist.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"datalist",args__43861__auto__);
}));

(dumdom.dom.datalist.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.datalist.cljs$lang$applyTo = (function (seq44160){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44160));
}));


dumdom.dom.dd = (function dumdom$dom$dd(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44563 = arguments.length;
var i__5727__auto___44564 = (0);
while(true){
if((i__5727__auto___44564 < len__5726__auto___44563)){
args__5732__auto__.push((arguments[i__5727__auto___44564]));

var G__44565 = (i__5727__auto___44564 + (1));
i__5727__auto___44564 = G__44565;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dd.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dd.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dd",args__43861__auto__);
}));

(dumdom.dom.dd.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dd.cljs$lang$applyTo = (function (seq44161){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44161));
}));


dumdom.dom.del = (function dumdom$dom$del(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44566 = arguments.length;
var i__5727__auto___44567 = (0);
while(true){
if((i__5727__auto___44567 < len__5726__auto___44566)){
args__5732__auto__.push((arguments[i__5727__auto___44567]));

var G__44568 = (i__5727__auto___44567 + (1));
i__5727__auto___44567 = G__44568;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.del.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.del.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"del",args__43861__auto__);
}));

(dumdom.dom.del.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.del.cljs$lang$applyTo = (function (seq44164){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44164));
}));


dumdom.dom.details = (function dumdom$dom$details(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44569 = arguments.length;
var i__5727__auto___44570 = (0);
while(true){
if((i__5727__auto___44570 < len__5726__auto___44569)){
args__5732__auto__.push((arguments[i__5727__auto___44570]));

var G__44571 = (i__5727__auto___44570 + (1));
i__5727__auto___44570 = G__44571;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.details.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.details.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"details",args__43861__auto__);
}));

(dumdom.dom.details.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.details.cljs$lang$applyTo = (function (seq44166){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44166));
}));


dumdom.dom.dfn = (function dumdom$dom$dfn(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44572 = arguments.length;
var i__5727__auto___44573 = (0);
while(true){
if((i__5727__auto___44573 < len__5726__auto___44572)){
args__5732__auto__.push((arguments[i__5727__auto___44573]));

var G__44574 = (i__5727__auto___44573 + (1));
i__5727__auto___44573 = G__44574;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dfn.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dfn.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dfn",args__43861__auto__);
}));

(dumdom.dom.dfn.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dfn.cljs$lang$applyTo = (function (seq44168){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44168));
}));


dumdom.dom.div = (function dumdom$dom$div(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44575 = arguments.length;
var i__5727__auto___44576 = (0);
while(true){
if((i__5727__auto___44576 < len__5726__auto___44575)){
args__5732__auto__.push((arguments[i__5727__auto___44576]));

var G__44577 = (i__5727__auto___44576 + (1));
i__5727__auto___44576 = G__44577;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.div.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.div.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"div",args__43861__auto__);
}));

(dumdom.dom.div.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.div.cljs$lang$applyTo = (function (seq44171){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44171));
}));


dumdom.dom.dl = (function dumdom$dom$dl(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44578 = arguments.length;
var i__5727__auto___44579 = (0);
while(true){
if((i__5727__auto___44579 < len__5726__auto___44578)){
args__5732__auto__.push((arguments[i__5727__auto___44579]));

var G__44580 = (i__5727__auto___44579 + (1));
i__5727__auto___44579 = G__44580;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dl.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dl.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dl",args__43861__auto__);
}));

(dumdom.dom.dl.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dl.cljs$lang$applyTo = (function (seq44174){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44174));
}));


dumdom.dom.dt = (function dumdom$dom$dt(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44581 = arguments.length;
var i__5727__auto___44582 = (0);
while(true){
if((i__5727__auto___44582 < len__5726__auto___44581)){
args__5732__auto__.push((arguments[i__5727__auto___44582]));

var G__44583 = (i__5727__auto___44582 + (1));
i__5727__auto___44582 = G__44583;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dt.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dt.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dt",args__43861__auto__);
}));

(dumdom.dom.dt.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dt.cljs$lang$applyTo = (function (seq44176){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44176));
}));


dumdom.dom.em = (function dumdom$dom$em(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44584 = arguments.length;
var i__5727__auto___44585 = (0);
while(true){
if((i__5727__auto___44585 < len__5726__auto___44584)){
args__5732__auto__.push((arguments[i__5727__auto___44585]));

var G__44586 = (i__5727__auto___44585 + (1));
i__5727__auto___44585 = G__44586;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.em.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.em.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"em",args__43861__auto__);
}));

(dumdom.dom.em.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.em.cljs$lang$applyTo = (function (seq44184){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44184));
}));


dumdom.dom.embed = (function dumdom$dom$embed(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44587 = arguments.length;
var i__5727__auto___44588 = (0);
while(true){
if((i__5727__auto___44588 < len__5726__auto___44587)){
args__5732__auto__.push((arguments[i__5727__auto___44588]));

var G__44589 = (i__5727__auto___44588 + (1));
i__5727__auto___44588 = G__44589;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.embed.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.embed.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"embed",args__43861__auto__);
}));

(dumdom.dom.embed.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.embed.cljs$lang$applyTo = (function (seq44190){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44190));
}));


dumdom.dom.fieldset = (function dumdom$dom$fieldset(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44590 = arguments.length;
var i__5727__auto___44591 = (0);
while(true){
if((i__5727__auto___44591 < len__5726__auto___44590)){
args__5732__auto__.push((arguments[i__5727__auto___44591]));

var G__44592 = (i__5727__auto___44591 + (1));
i__5727__auto___44591 = G__44592;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.fieldset.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.fieldset.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"fieldset",args__43861__auto__);
}));

(dumdom.dom.fieldset.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.fieldset.cljs$lang$applyTo = (function (seq44195){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44195));
}));


dumdom.dom.figcaption = (function dumdom$dom$figcaption(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44595 = arguments.length;
var i__5727__auto___44596 = (0);
while(true){
if((i__5727__auto___44596 < len__5726__auto___44595)){
args__5732__auto__.push((arguments[i__5727__auto___44596]));

var G__44597 = (i__5727__auto___44596 + (1));
i__5727__auto___44596 = G__44597;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.figcaption.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.figcaption.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"figcaption",args__43861__auto__);
}));

(dumdom.dom.figcaption.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.figcaption.cljs$lang$applyTo = (function (seq44208){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44208));
}));


dumdom.dom.figure = (function dumdom$dom$figure(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44598 = arguments.length;
var i__5727__auto___44599 = (0);
while(true){
if((i__5727__auto___44599 < len__5726__auto___44598)){
args__5732__auto__.push((arguments[i__5727__auto___44599]));

var G__44600 = (i__5727__auto___44599 + (1));
i__5727__auto___44599 = G__44600;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.figure.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.figure.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"figure",args__43861__auto__);
}));

(dumdom.dom.figure.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.figure.cljs$lang$applyTo = (function (seq44223){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44223));
}));


dumdom.dom.footer = (function dumdom$dom$footer(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44601 = arguments.length;
var i__5727__auto___44602 = (0);
while(true){
if((i__5727__auto___44602 < len__5726__auto___44601)){
args__5732__auto__.push((arguments[i__5727__auto___44602]));

var G__44603 = (i__5727__auto___44602 + (1));
i__5727__auto___44602 = G__44603;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.footer.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.footer.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"footer",args__43861__auto__);
}));

(dumdom.dom.footer.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.footer.cljs$lang$applyTo = (function (seq44227){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44227));
}));


dumdom.dom.form = (function dumdom$dom$form(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44605 = arguments.length;
var i__5727__auto___44606 = (0);
while(true){
if((i__5727__auto___44606 < len__5726__auto___44605)){
args__5732__auto__.push((arguments[i__5727__auto___44606]));

var G__44607 = (i__5727__auto___44606 + (1));
i__5727__auto___44606 = G__44607;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.form.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.form.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"form",args__43861__auto__);
}));

(dumdom.dom.form.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.form.cljs$lang$applyTo = (function (seq44280){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44280));
}));


dumdom.dom.h1 = (function dumdom$dom$h1(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44609 = arguments.length;
var i__5727__auto___44610 = (0);
while(true){
if((i__5727__auto___44610 < len__5726__auto___44609)){
args__5732__auto__.push((arguments[i__5727__auto___44610]));

var G__44612 = (i__5727__auto___44610 + (1));
i__5727__auto___44610 = G__44612;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h1.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h1.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h1",args__43861__auto__);
}));

(dumdom.dom.h1.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h1.cljs$lang$applyTo = (function (seq44287){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44287));
}));


dumdom.dom.h2 = (function dumdom$dom$h2(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44613 = arguments.length;
var i__5727__auto___44614 = (0);
while(true){
if((i__5727__auto___44614 < len__5726__auto___44613)){
args__5732__auto__.push((arguments[i__5727__auto___44614]));

var G__44616 = (i__5727__auto___44614 + (1));
i__5727__auto___44614 = G__44616;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h2.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h2.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h2",args__43861__auto__);
}));

(dumdom.dom.h2.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h2.cljs$lang$applyTo = (function (seq44292){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44292));
}));


dumdom.dom.h3 = (function dumdom$dom$h3(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44618 = arguments.length;
var i__5727__auto___44619 = (0);
while(true){
if((i__5727__auto___44619 < len__5726__auto___44618)){
args__5732__auto__.push((arguments[i__5727__auto___44619]));

var G__44620 = (i__5727__auto___44619 + (1));
i__5727__auto___44619 = G__44620;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h3.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h3.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h3",args__43861__auto__);
}));

(dumdom.dom.h3.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h3.cljs$lang$applyTo = (function (seq44293){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44293));
}));


dumdom.dom.h4 = (function dumdom$dom$h4(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44621 = arguments.length;
var i__5727__auto___44622 = (0);
while(true){
if((i__5727__auto___44622 < len__5726__auto___44621)){
args__5732__auto__.push((arguments[i__5727__auto___44622]));

var G__44623 = (i__5727__auto___44622 + (1));
i__5727__auto___44622 = G__44623;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h4.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h4.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h4",args__43861__auto__);
}));

(dumdom.dom.h4.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h4.cljs$lang$applyTo = (function (seq44294){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44294));
}));


dumdom.dom.h5 = (function dumdom$dom$h5(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44624 = arguments.length;
var i__5727__auto___44625 = (0);
while(true){
if((i__5727__auto___44625 < len__5726__auto___44624)){
args__5732__auto__.push((arguments[i__5727__auto___44625]));

var G__44626 = (i__5727__auto___44625 + (1));
i__5727__auto___44625 = G__44626;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h5.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h5.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h5",args__43861__auto__);
}));

(dumdom.dom.h5.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h5.cljs$lang$applyTo = (function (seq44295){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44295));
}));


dumdom.dom.h6 = (function dumdom$dom$h6(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44628 = arguments.length;
var i__5727__auto___44629 = (0);
while(true){
if((i__5727__auto___44629 < len__5726__auto___44628)){
args__5732__auto__.push((arguments[i__5727__auto___44629]));

var G__44630 = (i__5727__auto___44629 + (1));
i__5727__auto___44629 = G__44630;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h6.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h6.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h6",args__43861__auto__);
}));

(dumdom.dom.h6.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h6.cljs$lang$applyTo = (function (seq44303){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44303));
}));


dumdom.dom.head = (function dumdom$dom$head(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44631 = arguments.length;
var i__5727__auto___44632 = (0);
while(true){
if((i__5727__auto___44632 < len__5726__auto___44631)){
args__5732__auto__.push((arguments[i__5727__auto___44632]));

var G__44633 = (i__5727__auto___44632 + (1));
i__5727__auto___44632 = G__44633;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.head.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.head.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"head",args__43861__auto__);
}));

(dumdom.dom.head.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.head.cljs$lang$applyTo = (function (seq44312){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44312));
}));


dumdom.dom.header = (function dumdom$dom$header(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44634 = arguments.length;
var i__5727__auto___44635 = (0);
while(true){
if((i__5727__auto___44635 < len__5726__auto___44634)){
args__5732__auto__.push((arguments[i__5727__auto___44635]));

var G__44636 = (i__5727__auto___44635 + (1));
i__5727__auto___44635 = G__44636;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.header.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.header.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"header",args__43861__auto__);
}));

(dumdom.dom.header.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.header.cljs$lang$applyTo = (function (seq44317){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44317));
}));


dumdom.dom.hr = (function dumdom$dom$hr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44637 = arguments.length;
var i__5727__auto___44638 = (0);
while(true){
if((i__5727__auto___44638 < len__5726__auto___44637)){
args__5732__auto__.push((arguments[i__5727__auto___44638]));

var G__44639 = (i__5727__auto___44638 + (1));
i__5727__auto___44638 = G__44639;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.hr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.hr.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"hr",args__43861__auto__);
}));

(dumdom.dom.hr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.hr.cljs$lang$applyTo = (function (seq44320){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44320));
}));


dumdom.dom.html = (function dumdom$dom$html(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44640 = arguments.length;
var i__5727__auto___44641 = (0);
while(true){
if((i__5727__auto___44641 < len__5726__auto___44640)){
args__5732__auto__.push((arguments[i__5727__auto___44641]));

var G__44642 = (i__5727__auto___44641 + (1));
i__5727__auto___44641 = G__44642;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.html.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.html.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"html",args__43861__auto__);
}));

(dumdom.dom.html.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.html.cljs$lang$applyTo = (function (seq44321){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44321));
}));


dumdom.dom.i = (function dumdom$dom$i(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44643 = arguments.length;
var i__5727__auto___44644 = (0);
while(true){
if((i__5727__auto___44644 < len__5726__auto___44643)){
args__5732__auto__.push((arguments[i__5727__auto___44644]));

var G__44645 = (i__5727__auto___44644 + (1));
i__5727__auto___44644 = G__44645;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.i.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.i.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"i",args__43861__auto__);
}));

(dumdom.dom.i.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.i.cljs$lang$applyTo = (function (seq44322){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44322));
}));


dumdom.dom.iframe = (function dumdom$dom$iframe(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44646 = arguments.length;
var i__5727__auto___44647 = (0);
while(true){
if((i__5727__auto___44647 < len__5726__auto___44646)){
args__5732__auto__.push((arguments[i__5727__auto___44647]));

var G__44648 = (i__5727__auto___44647 + (1));
i__5727__auto___44647 = G__44648;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.iframe.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.iframe.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"iframe",args__43861__auto__);
}));

(dumdom.dom.iframe.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.iframe.cljs$lang$applyTo = (function (seq44326){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44326));
}));


dumdom.dom.img = (function dumdom$dom$img(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44649 = arguments.length;
var i__5727__auto___44650 = (0);
while(true){
if((i__5727__auto___44650 < len__5726__auto___44649)){
args__5732__auto__.push((arguments[i__5727__auto___44650]));

var G__44651 = (i__5727__auto___44650 + (1));
i__5727__auto___44650 = G__44651;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.img.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.img.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"img",args__43861__auto__);
}));

(dumdom.dom.img.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.img.cljs$lang$applyTo = (function (seq44331){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44331));
}));


dumdom.dom.input = (function dumdom$dom$input(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44652 = arguments.length;
var i__5727__auto___44653 = (0);
while(true){
if((i__5727__auto___44653 < len__5726__auto___44652)){
args__5732__auto__.push((arguments[i__5727__auto___44653]));

var G__44654 = (i__5727__auto___44653 + (1));
i__5727__auto___44653 = G__44654;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.input.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.input.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"input",args__43861__auto__);
}));

(dumdom.dom.input.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.input.cljs$lang$applyTo = (function (seq44334){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44334));
}));


dumdom.dom.ins = (function dumdom$dom$ins(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44655 = arguments.length;
var i__5727__auto___44656 = (0);
while(true){
if((i__5727__auto___44656 < len__5726__auto___44655)){
args__5732__auto__.push((arguments[i__5727__auto___44656]));

var G__44657 = (i__5727__auto___44656 + (1));
i__5727__auto___44656 = G__44657;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ins.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ins.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ins",args__43861__auto__);
}));

(dumdom.dom.ins.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ins.cljs$lang$applyTo = (function (seq44341){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44341));
}));


dumdom.dom.kbd = (function dumdom$dom$kbd(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44658 = arguments.length;
var i__5727__auto___44659 = (0);
while(true){
if((i__5727__auto___44659 < len__5726__auto___44658)){
args__5732__auto__.push((arguments[i__5727__auto___44659]));

var G__44660 = (i__5727__auto___44659 + (1));
i__5727__auto___44659 = G__44660;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.kbd.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.kbd.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"kbd",args__43861__auto__);
}));

(dumdom.dom.kbd.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.kbd.cljs$lang$applyTo = (function (seq44349){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44349));
}));


dumdom.dom.keygen = (function dumdom$dom$keygen(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44661 = arguments.length;
var i__5727__auto___44662 = (0);
while(true){
if((i__5727__auto___44662 < len__5726__auto___44661)){
args__5732__auto__.push((arguments[i__5727__auto___44662]));

var G__44663 = (i__5727__auto___44662 + (1));
i__5727__auto___44662 = G__44663;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.keygen.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.keygen.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"keygen",args__43861__auto__);
}));

(dumdom.dom.keygen.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.keygen.cljs$lang$applyTo = (function (seq44353){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44353));
}));


dumdom.dom.label = (function dumdom$dom$label(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44666 = arguments.length;
var i__5727__auto___44667 = (0);
while(true){
if((i__5727__auto___44667 < len__5726__auto___44666)){
args__5732__auto__.push((arguments[i__5727__auto___44667]));

var G__44668 = (i__5727__auto___44667 + (1));
i__5727__auto___44667 = G__44668;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.label.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.label.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"label",args__43861__auto__);
}));

(dumdom.dom.label.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.label.cljs$lang$applyTo = (function (seq44366){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44366));
}));


dumdom.dom.legend = (function dumdom$dom$legend(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44669 = arguments.length;
var i__5727__auto___44670 = (0);
while(true){
if((i__5727__auto___44670 < len__5726__auto___44669)){
args__5732__auto__.push((arguments[i__5727__auto___44670]));

var G__44671 = (i__5727__auto___44670 + (1));
i__5727__auto___44670 = G__44671;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.legend.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.legend.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"legend",args__43861__auto__);
}));

(dumdom.dom.legend.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.legend.cljs$lang$applyTo = (function (seq44367){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44367));
}));


dumdom.dom.li = (function dumdom$dom$li(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44672 = arguments.length;
var i__5727__auto___44673 = (0);
while(true){
if((i__5727__auto___44673 < len__5726__auto___44672)){
args__5732__auto__.push((arguments[i__5727__auto___44673]));

var G__44674 = (i__5727__auto___44673 + (1));
i__5727__auto___44673 = G__44674;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.li.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.li.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"li",args__43861__auto__);
}));

(dumdom.dom.li.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.li.cljs$lang$applyTo = (function (seq44370){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44370));
}));


dumdom.dom.link = (function dumdom$dom$link(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44677 = arguments.length;
var i__5727__auto___44678 = (0);
while(true){
if((i__5727__auto___44678 < len__5726__auto___44677)){
args__5732__auto__.push((arguments[i__5727__auto___44678]));

var G__44679 = (i__5727__auto___44678 + (1));
i__5727__auto___44678 = G__44679;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.link.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.link.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"link",args__43861__auto__);
}));

(dumdom.dom.link.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.link.cljs$lang$applyTo = (function (seq44376){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44376));
}));


dumdom.dom.main = (function dumdom$dom$main(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44681 = arguments.length;
var i__5727__auto___44682 = (0);
while(true){
if((i__5727__auto___44682 < len__5726__auto___44681)){
args__5732__auto__.push((arguments[i__5727__auto___44682]));

var G__44684 = (i__5727__auto___44682 + (1));
i__5727__auto___44682 = G__44684;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.main.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.main.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"main",args__43861__auto__);
}));

(dumdom.dom.main.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.main.cljs$lang$applyTo = (function (seq44377){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44377));
}));


dumdom.dom.map = (function dumdom$dom$map(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44685 = arguments.length;
var i__5727__auto___44686 = (0);
while(true){
if((i__5727__auto___44686 < len__5726__auto___44685)){
args__5732__auto__.push((arguments[i__5727__auto___44686]));

var G__44687 = (i__5727__auto___44686 + (1));
i__5727__auto___44686 = G__44687;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.map.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.map.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"map",args__43861__auto__);
}));

(dumdom.dom.map.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.map.cljs$lang$applyTo = (function (seq44382){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44382));
}));


dumdom.dom.mark = (function dumdom$dom$mark(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44688 = arguments.length;
var i__5727__auto___44689 = (0);
while(true){
if((i__5727__auto___44689 < len__5726__auto___44688)){
args__5732__auto__.push((arguments[i__5727__auto___44689]));

var G__44690 = (i__5727__auto___44689 + (1));
i__5727__auto___44689 = G__44690;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.mark.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.mark.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"mark",args__43861__auto__);
}));

(dumdom.dom.mark.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.mark.cljs$lang$applyTo = (function (seq44383){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44383));
}));


dumdom.dom.menu = (function dumdom$dom$menu(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44694 = arguments.length;
var i__5727__auto___44695 = (0);
while(true){
if((i__5727__auto___44695 < len__5726__auto___44694)){
args__5732__auto__.push((arguments[i__5727__auto___44695]));

var G__44696 = (i__5727__auto___44695 + (1));
i__5727__auto___44695 = G__44696;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.menu.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.menu.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"menu",args__43861__auto__);
}));

(dumdom.dom.menu.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.menu.cljs$lang$applyTo = (function (seq44384){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44384));
}));


dumdom.dom.menuitem = (function dumdom$dom$menuitem(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44698 = arguments.length;
var i__5727__auto___44699 = (0);
while(true){
if((i__5727__auto___44699 < len__5726__auto___44698)){
args__5732__auto__.push((arguments[i__5727__auto___44699]));

var G__44700 = (i__5727__auto___44699 + (1));
i__5727__auto___44699 = G__44700;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.menuitem.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.menuitem.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"menuitem",args__43861__auto__);
}));

(dumdom.dom.menuitem.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.menuitem.cljs$lang$applyTo = (function (seq44386){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44386));
}));


dumdom.dom.meta = (function dumdom$dom$meta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44701 = arguments.length;
var i__5727__auto___44702 = (0);
while(true){
if((i__5727__auto___44702 < len__5726__auto___44701)){
args__5732__auto__.push((arguments[i__5727__auto___44702]));

var G__44703 = (i__5727__auto___44702 + (1));
i__5727__auto___44702 = G__44703;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.meta.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.meta.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"meta",args__43861__auto__);
}));

(dumdom.dom.meta.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.meta.cljs$lang$applyTo = (function (seq44387){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44387));
}));


dumdom.dom.meter = (function dumdom$dom$meter(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44706 = arguments.length;
var i__5727__auto___44707 = (0);
while(true){
if((i__5727__auto___44707 < len__5726__auto___44706)){
args__5732__auto__.push((arguments[i__5727__auto___44707]));

var G__44709 = (i__5727__auto___44707 + (1));
i__5727__auto___44707 = G__44709;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.meter.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.meter.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"meter",args__43861__auto__);
}));

(dumdom.dom.meter.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.meter.cljs$lang$applyTo = (function (seq44388){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44388));
}));


dumdom.dom.nav = (function dumdom$dom$nav(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44711 = arguments.length;
var i__5727__auto___44712 = (0);
while(true){
if((i__5727__auto___44712 < len__5726__auto___44711)){
args__5732__auto__.push((arguments[i__5727__auto___44712]));

var G__44713 = (i__5727__auto___44712 + (1));
i__5727__auto___44712 = G__44713;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.nav.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.nav.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"nav",args__43861__auto__);
}));

(dumdom.dom.nav.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.nav.cljs$lang$applyTo = (function (seq44389){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44389));
}));


dumdom.dom.noscript = (function dumdom$dom$noscript(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44714 = arguments.length;
var i__5727__auto___44715 = (0);
while(true){
if((i__5727__auto___44715 < len__5726__auto___44714)){
args__5732__auto__.push((arguments[i__5727__auto___44715]));

var G__44717 = (i__5727__auto___44715 + (1));
i__5727__auto___44715 = G__44717;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.noscript.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.noscript.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"noscript",args__43861__auto__);
}));

(dumdom.dom.noscript.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.noscript.cljs$lang$applyTo = (function (seq44391){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44391));
}));


dumdom.dom.object = (function dumdom$dom$object(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44718 = arguments.length;
var i__5727__auto___44719 = (0);
while(true){
if((i__5727__auto___44719 < len__5726__auto___44718)){
args__5732__auto__.push((arguments[i__5727__auto___44719]));

var G__44720 = (i__5727__auto___44719 + (1));
i__5727__auto___44719 = G__44720;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.object.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.object.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"object",args__43861__auto__);
}));

(dumdom.dom.object.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.object.cljs$lang$applyTo = (function (seq44392){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44392));
}));


dumdom.dom.ol = (function dumdom$dom$ol(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44721 = arguments.length;
var i__5727__auto___44722 = (0);
while(true){
if((i__5727__auto___44722 < len__5726__auto___44721)){
args__5732__auto__.push((arguments[i__5727__auto___44722]));

var G__44726 = (i__5727__auto___44722 + (1));
i__5727__auto___44722 = G__44726;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ol.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ol.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ol",args__43861__auto__);
}));

(dumdom.dom.ol.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ol.cljs$lang$applyTo = (function (seq44393){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44393));
}));


dumdom.dom.optgroup = (function dumdom$dom$optgroup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44728 = arguments.length;
var i__5727__auto___44729 = (0);
while(true){
if((i__5727__auto___44729 < len__5726__auto___44728)){
args__5732__auto__.push((arguments[i__5727__auto___44729]));

var G__44730 = (i__5727__auto___44729 + (1));
i__5727__auto___44729 = G__44730;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.optgroup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.optgroup.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"optgroup",args__43861__auto__);
}));

(dumdom.dom.optgroup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.optgroup.cljs$lang$applyTo = (function (seq44394){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44394));
}));


dumdom.dom.option = (function dumdom$dom$option(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44731 = arguments.length;
var i__5727__auto___44732 = (0);
while(true){
if((i__5727__auto___44732 < len__5726__auto___44731)){
args__5732__auto__.push((arguments[i__5727__auto___44732]));

var G__44733 = (i__5727__auto___44732 + (1));
i__5727__auto___44732 = G__44733;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.option.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.option.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"option",args__43861__auto__);
}));

(dumdom.dom.option.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.option.cljs$lang$applyTo = (function (seq44395){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44395));
}));


dumdom.dom.output = (function dumdom$dom$output(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44734 = arguments.length;
var i__5727__auto___44735 = (0);
while(true){
if((i__5727__auto___44735 < len__5726__auto___44734)){
args__5732__auto__.push((arguments[i__5727__auto___44735]));

var G__44736 = (i__5727__auto___44735 + (1));
i__5727__auto___44735 = G__44736;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.output.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.output.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"output",args__43861__auto__);
}));

(dumdom.dom.output.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.output.cljs$lang$applyTo = (function (seq44396){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44396));
}));


dumdom.dom.p = (function dumdom$dom$p(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44737 = arguments.length;
var i__5727__auto___44738 = (0);
while(true){
if((i__5727__auto___44738 < len__5726__auto___44737)){
args__5732__auto__.push((arguments[i__5727__auto___44738]));

var G__44739 = (i__5727__auto___44738 + (1));
i__5727__auto___44738 = G__44739;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.p.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.p.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"p",args__43861__auto__);
}));

(dumdom.dom.p.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.p.cljs$lang$applyTo = (function (seq44397){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44397));
}));


dumdom.dom.param = (function dumdom$dom$param(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44741 = arguments.length;
var i__5727__auto___44742 = (0);
while(true){
if((i__5727__auto___44742 < len__5726__auto___44741)){
args__5732__auto__.push((arguments[i__5727__auto___44742]));

var G__44743 = (i__5727__auto___44742 + (1));
i__5727__auto___44742 = G__44743;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.param.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.param.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"param",args__43861__auto__);
}));

(dumdom.dom.param.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.param.cljs$lang$applyTo = (function (seq44398){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44398));
}));


dumdom.dom.pre = (function dumdom$dom$pre(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44744 = arguments.length;
var i__5727__auto___44745 = (0);
while(true){
if((i__5727__auto___44745 < len__5726__auto___44744)){
args__5732__auto__.push((arguments[i__5727__auto___44745]));

var G__44746 = (i__5727__auto___44745 + (1));
i__5727__auto___44745 = G__44746;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.pre.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.pre.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"pre",args__43861__auto__);
}));

(dumdom.dom.pre.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.pre.cljs$lang$applyTo = (function (seq44399){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44399));
}));


dumdom.dom.progress = (function dumdom$dom$progress(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44747 = arguments.length;
var i__5727__auto___44748 = (0);
while(true){
if((i__5727__auto___44748 < len__5726__auto___44747)){
args__5732__auto__.push((arguments[i__5727__auto___44748]));

var G__44749 = (i__5727__auto___44748 + (1));
i__5727__auto___44748 = G__44749;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.progress.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.progress.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"progress",args__43861__auto__);
}));

(dumdom.dom.progress.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.progress.cljs$lang$applyTo = (function (seq44401){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44401));
}));


dumdom.dom.q = (function dumdom$dom$q(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44750 = arguments.length;
var i__5727__auto___44751 = (0);
while(true){
if((i__5727__auto___44751 < len__5726__auto___44750)){
args__5732__auto__.push((arguments[i__5727__auto___44751]));

var G__44752 = (i__5727__auto___44751 + (1));
i__5727__auto___44751 = G__44752;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.q.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.q.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"q",args__43861__auto__);
}));

(dumdom.dom.q.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.q.cljs$lang$applyTo = (function (seq44402){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44402));
}));


dumdom.dom.rp = (function dumdom$dom$rp(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44758 = arguments.length;
var i__5727__auto___44759 = (0);
while(true){
if((i__5727__auto___44759 < len__5726__auto___44758)){
args__5732__auto__.push((arguments[i__5727__auto___44759]));

var G__44760 = (i__5727__auto___44759 + (1));
i__5727__auto___44759 = G__44760;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rp.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rp.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rp",args__43861__auto__);
}));

(dumdom.dom.rp.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rp.cljs$lang$applyTo = (function (seq44403){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44403));
}));


dumdom.dom.rt = (function dumdom$dom$rt(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44761 = arguments.length;
var i__5727__auto___44762 = (0);
while(true){
if((i__5727__auto___44762 < len__5726__auto___44761)){
args__5732__auto__.push((arguments[i__5727__auto___44762]));

var G__44763 = (i__5727__auto___44762 + (1));
i__5727__auto___44762 = G__44763;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rt.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rt.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rt",args__43861__auto__);
}));

(dumdom.dom.rt.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rt.cljs$lang$applyTo = (function (seq44404){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44404));
}));


dumdom.dom.ruby = (function dumdom$dom$ruby(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44764 = arguments.length;
var i__5727__auto___44765 = (0);
while(true){
if((i__5727__auto___44765 < len__5726__auto___44764)){
args__5732__auto__.push((arguments[i__5727__auto___44765]));

var G__44766 = (i__5727__auto___44765 + (1));
i__5727__auto___44765 = G__44766;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ruby.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ruby.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ruby",args__43861__auto__);
}));

(dumdom.dom.ruby.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ruby.cljs$lang$applyTo = (function (seq44405){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44405));
}));


dumdom.dom.s = (function dumdom$dom$s(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44768 = arguments.length;
var i__5727__auto___44769 = (0);
while(true){
if((i__5727__auto___44769 < len__5726__auto___44768)){
args__5732__auto__.push((arguments[i__5727__auto___44769]));

var G__44770 = (i__5727__auto___44769 + (1));
i__5727__auto___44769 = G__44770;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.s.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.s.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"s",args__43861__auto__);
}));

(dumdom.dom.s.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.s.cljs$lang$applyTo = (function (seq44406){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44406));
}));


dumdom.dom.samp = (function dumdom$dom$samp(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44771 = arguments.length;
var i__5727__auto___44772 = (0);
while(true){
if((i__5727__auto___44772 < len__5726__auto___44771)){
args__5732__auto__.push((arguments[i__5727__auto___44772]));

var G__44773 = (i__5727__auto___44772 + (1));
i__5727__auto___44772 = G__44773;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.samp.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.samp.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"samp",args__43861__auto__);
}));

(dumdom.dom.samp.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.samp.cljs$lang$applyTo = (function (seq44407){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44407));
}));


dumdom.dom.script = (function dumdom$dom$script(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44774 = arguments.length;
var i__5727__auto___44775 = (0);
while(true){
if((i__5727__auto___44775 < len__5726__auto___44774)){
args__5732__auto__.push((arguments[i__5727__auto___44775]));

var G__44776 = (i__5727__auto___44775 + (1));
i__5727__auto___44775 = G__44776;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.script.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.script.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"script",args__43861__auto__);
}));

(dumdom.dom.script.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.script.cljs$lang$applyTo = (function (seq44408){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44408));
}));


dumdom.dom.section = (function dumdom$dom$section(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44777 = arguments.length;
var i__5727__auto___44778 = (0);
while(true){
if((i__5727__auto___44778 < len__5726__auto___44777)){
args__5732__auto__.push((arguments[i__5727__auto___44778]));

var G__44779 = (i__5727__auto___44778 + (1));
i__5727__auto___44778 = G__44779;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.section.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.section.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"section",args__43861__auto__);
}));

(dumdom.dom.section.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.section.cljs$lang$applyTo = (function (seq44409){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44409));
}));


dumdom.dom.select = (function dumdom$dom$select(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44780 = arguments.length;
var i__5727__auto___44781 = (0);
while(true){
if((i__5727__auto___44781 < len__5726__auto___44780)){
args__5732__auto__.push((arguments[i__5727__auto___44781]));

var G__44782 = (i__5727__auto___44781 + (1));
i__5727__auto___44781 = G__44782;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.select.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.select.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"select",args__43861__auto__);
}));

(dumdom.dom.select.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.select.cljs$lang$applyTo = (function (seq44410){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44410));
}));


dumdom.dom.small = (function dumdom$dom$small(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44785 = arguments.length;
var i__5727__auto___44786 = (0);
while(true){
if((i__5727__auto___44786 < len__5726__auto___44785)){
args__5732__auto__.push((arguments[i__5727__auto___44786]));

var G__44787 = (i__5727__auto___44786 + (1));
i__5727__auto___44786 = G__44787;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.small.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.small.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"small",args__43861__auto__);
}));

(dumdom.dom.small.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.small.cljs$lang$applyTo = (function (seq44411){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44411));
}));


dumdom.dom.source = (function dumdom$dom$source(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44791 = arguments.length;
var i__5727__auto___44792 = (0);
while(true){
if((i__5727__auto___44792 < len__5726__auto___44791)){
args__5732__auto__.push((arguments[i__5727__auto___44792]));

var G__44793 = (i__5727__auto___44792 + (1));
i__5727__auto___44792 = G__44793;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.source.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.source.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"source",args__43861__auto__);
}));

(dumdom.dom.source.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.source.cljs$lang$applyTo = (function (seq44412){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44412));
}));


dumdom.dom.span = (function dumdom$dom$span(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44795 = arguments.length;
var i__5727__auto___44796 = (0);
while(true){
if((i__5727__auto___44796 < len__5726__auto___44795)){
args__5732__auto__.push((arguments[i__5727__auto___44796]));

var G__44797 = (i__5727__auto___44796 + (1));
i__5727__auto___44796 = G__44797;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.span.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.span.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"span",args__43861__auto__);
}));

(dumdom.dom.span.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.span.cljs$lang$applyTo = (function (seq44413){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44413));
}));


dumdom.dom.strong = (function dumdom$dom$strong(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44798 = arguments.length;
var i__5727__auto___44799 = (0);
while(true){
if((i__5727__auto___44799 < len__5726__auto___44798)){
args__5732__auto__.push((arguments[i__5727__auto___44799]));

var G__44801 = (i__5727__auto___44799 + (1));
i__5727__auto___44799 = G__44801;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.strong.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.strong.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"strong",args__43861__auto__);
}));

(dumdom.dom.strong.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.strong.cljs$lang$applyTo = (function (seq44414){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44414));
}));


dumdom.dom.style = (function dumdom$dom$style(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44802 = arguments.length;
var i__5727__auto___44803 = (0);
while(true){
if((i__5727__auto___44803 < len__5726__auto___44802)){
args__5732__auto__.push((arguments[i__5727__auto___44803]));

var G__44804 = (i__5727__auto___44803 + (1));
i__5727__auto___44803 = G__44804;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.style.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.style.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"style",args__43861__auto__);
}));

(dumdom.dom.style.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.style.cljs$lang$applyTo = (function (seq44415){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44415));
}));


dumdom.dom.sub = (function dumdom$dom$sub(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44805 = arguments.length;
var i__5727__auto___44806 = (0);
while(true){
if((i__5727__auto___44806 < len__5726__auto___44805)){
args__5732__auto__.push((arguments[i__5727__auto___44806]));

var G__44807 = (i__5727__auto___44806 + (1));
i__5727__auto___44806 = G__44807;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.sub.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.sub.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"sub",args__43861__auto__);
}));

(dumdom.dom.sub.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.sub.cljs$lang$applyTo = (function (seq44416){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44416));
}));


dumdom.dom.summary = (function dumdom$dom$summary(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44808 = arguments.length;
var i__5727__auto___44809 = (0);
while(true){
if((i__5727__auto___44809 < len__5726__auto___44808)){
args__5732__auto__.push((arguments[i__5727__auto___44809]));

var G__44810 = (i__5727__auto___44809 + (1));
i__5727__auto___44809 = G__44810;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.summary.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.summary.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"summary",args__43861__auto__);
}));

(dumdom.dom.summary.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.summary.cljs$lang$applyTo = (function (seq44417){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44417));
}));


dumdom.dom.sup = (function dumdom$dom$sup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44811 = arguments.length;
var i__5727__auto___44812 = (0);
while(true){
if((i__5727__auto___44812 < len__5726__auto___44811)){
args__5732__auto__.push((arguments[i__5727__auto___44812]));

var G__44813 = (i__5727__auto___44812 + (1));
i__5727__auto___44812 = G__44813;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.sup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.sup.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"sup",args__43861__auto__);
}));

(dumdom.dom.sup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.sup.cljs$lang$applyTo = (function (seq44418){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44418));
}));


dumdom.dom.table = (function dumdom$dom$table(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44814 = arguments.length;
var i__5727__auto___44815 = (0);
while(true){
if((i__5727__auto___44815 < len__5726__auto___44814)){
args__5732__auto__.push((arguments[i__5727__auto___44815]));

var G__44816 = (i__5727__auto___44815 + (1));
i__5727__auto___44815 = G__44816;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.table.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.table.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"table",args__43861__auto__);
}));

(dumdom.dom.table.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.table.cljs$lang$applyTo = (function (seq44419){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44419));
}));


dumdom.dom.tbody = (function dumdom$dom$tbody(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44817 = arguments.length;
var i__5727__auto___44818 = (0);
while(true){
if((i__5727__auto___44818 < len__5726__auto___44817)){
args__5732__auto__.push((arguments[i__5727__auto___44818]));

var G__44819 = (i__5727__auto___44818 + (1));
i__5727__auto___44818 = G__44819;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tbody.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tbody.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tbody",args__43861__auto__);
}));

(dumdom.dom.tbody.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tbody.cljs$lang$applyTo = (function (seq44420){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44420));
}));


dumdom.dom.td = (function dumdom$dom$td(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44821 = arguments.length;
var i__5727__auto___44822 = (0);
while(true){
if((i__5727__auto___44822 < len__5726__auto___44821)){
args__5732__auto__.push((arguments[i__5727__auto___44822]));

var G__44823 = (i__5727__auto___44822 + (1));
i__5727__auto___44822 = G__44823;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.td.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.td.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"td",args__43861__auto__);
}));

(dumdom.dom.td.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.td.cljs$lang$applyTo = (function (seq44421){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44421));
}));


dumdom.dom.textarea = (function dumdom$dom$textarea(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44827 = arguments.length;
var i__5727__auto___44828 = (0);
while(true){
if((i__5727__auto___44828 < len__5726__auto___44827)){
args__5732__auto__.push((arguments[i__5727__auto___44828]));

var G__44829 = (i__5727__auto___44828 + (1));
i__5727__auto___44828 = G__44829;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.textarea.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.textarea.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"textarea",args__43861__auto__);
}));

(dumdom.dom.textarea.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.textarea.cljs$lang$applyTo = (function (seq44422){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44422));
}));


dumdom.dom.tfoot = (function dumdom$dom$tfoot(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44831 = arguments.length;
var i__5727__auto___44832 = (0);
while(true){
if((i__5727__auto___44832 < len__5726__auto___44831)){
args__5732__auto__.push((arguments[i__5727__auto___44832]));

var G__44833 = (i__5727__auto___44832 + (1));
i__5727__auto___44832 = G__44833;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tfoot.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tfoot.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tfoot",args__43861__auto__);
}));

(dumdom.dom.tfoot.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tfoot.cljs$lang$applyTo = (function (seq44423){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44423));
}));


dumdom.dom.th = (function dumdom$dom$th(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44834 = arguments.length;
var i__5727__auto___44835 = (0);
while(true){
if((i__5727__auto___44835 < len__5726__auto___44834)){
args__5732__auto__.push((arguments[i__5727__auto___44835]));

var G__44836 = (i__5727__auto___44835 + (1));
i__5727__auto___44835 = G__44836;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.th.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.th.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"th",args__43861__auto__);
}));

(dumdom.dom.th.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.th.cljs$lang$applyTo = (function (seq44424){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44424));
}));


dumdom.dom.thead = (function dumdom$dom$thead(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44837 = arguments.length;
var i__5727__auto___44838 = (0);
while(true){
if((i__5727__auto___44838 < len__5726__auto___44837)){
args__5732__auto__.push((arguments[i__5727__auto___44838]));

var G__44839 = (i__5727__auto___44838 + (1));
i__5727__auto___44838 = G__44839;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.thead.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.thead.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"thead",args__43861__auto__);
}));

(dumdom.dom.thead.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.thead.cljs$lang$applyTo = (function (seq44425){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44425));
}));


dumdom.dom.time = (function dumdom$dom$time(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44840 = arguments.length;
var i__5727__auto___44841 = (0);
while(true){
if((i__5727__auto___44841 < len__5726__auto___44840)){
args__5732__auto__.push((arguments[i__5727__auto___44841]));

var G__44842 = (i__5727__auto___44841 + (1));
i__5727__auto___44841 = G__44842;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.time.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.time.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"time",args__43861__auto__);
}));

(dumdom.dom.time.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.time.cljs$lang$applyTo = (function (seq44426){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44426));
}));


dumdom.dom.title = (function dumdom$dom$title(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44844 = arguments.length;
var i__5727__auto___44845 = (0);
while(true){
if((i__5727__auto___44845 < len__5726__auto___44844)){
args__5732__auto__.push((arguments[i__5727__auto___44845]));

var G__44846 = (i__5727__auto___44845 + (1));
i__5727__auto___44845 = G__44846;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.title.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.title.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"title",args__43861__auto__);
}));

(dumdom.dom.title.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.title.cljs$lang$applyTo = (function (seq44427){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44427));
}));


dumdom.dom.tr = (function dumdom$dom$tr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44847 = arguments.length;
var i__5727__auto___44848 = (0);
while(true){
if((i__5727__auto___44848 < len__5726__auto___44847)){
args__5732__auto__.push((arguments[i__5727__auto___44848]));

var G__44849 = (i__5727__auto___44848 + (1));
i__5727__auto___44848 = G__44849;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tr.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tr",args__43861__auto__);
}));

(dumdom.dom.tr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tr.cljs$lang$applyTo = (function (seq44428){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44428));
}));


dumdom.dom.track = (function dumdom$dom$track(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44850 = arguments.length;
var i__5727__auto___44851 = (0);
while(true){
if((i__5727__auto___44851 < len__5726__auto___44850)){
args__5732__auto__.push((arguments[i__5727__auto___44851]));

var G__44852 = (i__5727__auto___44851 + (1));
i__5727__auto___44851 = G__44852;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.track.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.track.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"track",args__43861__auto__);
}));

(dumdom.dom.track.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.track.cljs$lang$applyTo = (function (seq44429){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44429));
}));


dumdom.dom.u = (function dumdom$dom$u(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44853 = arguments.length;
var i__5727__auto___44854 = (0);
while(true){
if((i__5727__auto___44854 < len__5726__auto___44853)){
args__5732__auto__.push((arguments[i__5727__auto___44854]));

var G__44855 = (i__5727__auto___44854 + (1));
i__5727__auto___44854 = G__44855;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.u.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.u.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"u",args__43861__auto__);
}));

(dumdom.dom.u.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.u.cljs$lang$applyTo = (function (seq44430){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44430));
}));


dumdom.dom.ul = (function dumdom$dom$ul(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44858 = arguments.length;
var i__5727__auto___44859 = (0);
while(true){
if((i__5727__auto___44859 < len__5726__auto___44858)){
args__5732__auto__.push((arguments[i__5727__auto___44859]));

var G__44860 = (i__5727__auto___44859 + (1));
i__5727__auto___44859 = G__44860;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ul.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ul.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ul",args__43861__auto__);
}));

(dumdom.dom.ul.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ul.cljs$lang$applyTo = (function (seq44431){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44431));
}));


dumdom.dom.var$ = (function dumdom$dom$var(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44861 = arguments.length;
var i__5727__auto___44862 = (0);
while(true){
if((i__5727__auto___44862 < len__5726__auto___44861)){
args__5732__auto__.push((arguments[i__5727__auto___44862]));

var G__44863 = (i__5727__auto___44862 + (1));
i__5727__auto___44862 = G__44863;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.var$.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.var$.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"var",args__43861__auto__);
}));

(dumdom.dom.var$.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.var$.cljs$lang$applyTo = (function (seq44432){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44432));
}));


dumdom.dom.video = (function dumdom$dom$video(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44868 = arguments.length;
var i__5727__auto___44869 = (0);
while(true){
if((i__5727__auto___44869 < len__5726__auto___44868)){
args__5732__auto__.push((arguments[i__5727__auto___44869]));

var G__44870 = (i__5727__auto___44869 + (1));
i__5727__auto___44869 = G__44870;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.video.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.video.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"video",args__43861__auto__);
}));

(dumdom.dom.video.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.video.cljs$lang$applyTo = (function (seq44433){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44433));
}));


dumdom.dom.wbr = (function dumdom$dom$wbr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44873 = arguments.length;
var i__5727__auto___44874 = (0);
while(true){
if((i__5727__auto___44874 < len__5726__auto___44873)){
args__5732__auto__.push((arguments[i__5727__auto___44874]));

var G__44875 = (i__5727__auto___44874 + (1));
i__5727__auto___44874 = G__44875;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.wbr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.wbr.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"wbr",args__43861__auto__);
}));

(dumdom.dom.wbr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.wbr.cljs$lang$applyTo = (function (seq44434){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44434));
}));


dumdom.dom.circle = (function dumdom$dom$circle(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44882 = arguments.length;
var i__5727__auto___44883 = (0);
while(true){
if((i__5727__auto___44883 < len__5726__auto___44882)){
args__5732__auto__.push((arguments[i__5727__auto___44883]));

var G__44885 = (i__5727__auto___44883 + (1));
i__5727__auto___44883 = G__44885;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.circle.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.circle.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"circle",args__43861__auto__);
}));

(dumdom.dom.circle.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.circle.cljs$lang$applyTo = (function (seq44435){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44435));
}));


dumdom.dom.clipPath = (function dumdom$dom$clipPath(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44886 = arguments.length;
var i__5727__auto___44887 = (0);
while(true){
if((i__5727__auto___44887 < len__5726__auto___44886)){
args__5732__auto__.push((arguments[i__5727__auto___44887]));

var G__44888 = (i__5727__auto___44887 + (1));
i__5727__auto___44887 = G__44888;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.clipPath.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.clipPath.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"clipPath",args__43861__auto__);
}));

(dumdom.dom.clipPath.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.clipPath.cljs$lang$applyTo = (function (seq44436){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44436));
}));


dumdom.dom.defs = (function dumdom$dom$defs(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44892 = arguments.length;
var i__5727__auto___44893 = (0);
while(true){
if((i__5727__auto___44893 < len__5726__auto___44892)){
args__5732__auto__.push((arguments[i__5727__auto___44893]));

var G__44894 = (i__5727__auto___44893 + (1));
i__5727__auto___44893 = G__44894;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.defs.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.defs.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"defs",args__43861__auto__);
}));

(dumdom.dom.defs.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.defs.cljs$lang$applyTo = (function (seq44438){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44438));
}));


dumdom.dom.ellipse = (function dumdom$dom$ellipse(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44897 = arguments.length;
var i__5727__auto___44898 = (0);
while(true){
if((i__5727__auto___44898 < len__5726__auto___44897)){
args__5732__auto__.push((arguments[i__5727__auto___44898]));

var G__44899 = (i__5727__auto___44898 + (1));
i__5727__auto___44898 = G__44899;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ellipse.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ellipse.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ellipse",args__43861__auto__);
}));

(dumdom.dom.ellipse.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ellipse.cljs$lang$applyTo = (function (seq44441){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44441));
}));


dumdom.dom.g = (function dumdom$dom$g(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44907 = arguments.length;
var i__5727__auto___44908 = (0);
while(true){
if((i__5727__auto___44908 < len__5726__auto___44907)){
args__5732__auto__.push((arguments[i__5727__auto___44908]));

var G__44909 = (i__5727__auto___44908 + (1));
i__5727__auto___44908 = G__44909;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.g.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.g.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"g",args__43861__auto__);
}));

(dumdom.dom.g.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.g.cljs$lang$applyTo = (function (seq44444){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44444));
}));


dumdom.dom.image = (function dumdom$dom$image(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44911 = arguments.length;
var i__5727__auto___44912 = (0);
while(true){
if((i__5727__auto___44912 < len__5726__auto___44911)){
args__5732__auto__.push((arguments[i__5727__auto___44912]));

var G__44913 = (i__5727__auto___44912 + (1));
i__5727__auto___44912 = G__44913;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.image.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.image.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"image",args__43861__auto__);
}));

(dumdom.dom.image.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.image.cljs$lang$applyTo = (function (seq44447){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44447));
}));


dumdom.dom.line = (function dumdom$dom$line(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44917 = arguments.length;
var i__5727__auto___44918 = (0);
while(true){
if((i__5727__auto___44918 < len__5726__auto___44917)){
args__5732__auto__.push((arguments[i__5727__auto___44918]));

var G__44920 = (i__5727__auto___44918 + (1));
i__5727__auto___44918 = G__44920;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.line.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.line.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"line",args__43861__auto__);
}));

(dumdom.dom.line.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.line.cljs$lang$applyTo = (function (seq44448){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44448));
}));


dumdom.dom.linearGradient = (function dumdom$dom$linearGradient(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44925 = arguments.length;
var i__5727__auto___44926 = (0);
while(true){
if((i__5727__auto___44926 < len__5726__auto___44925)){
args__5732__auto__.push((arguments[i__5727__auto___44926]));

var G__44927 = (i__5727__auto___44926 + (1));
i__5727__auto___44926 = G__44927;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.linearGradient.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.linearGradient.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"linearGradient",args__43861__auto__);
}));

(dumdom.dom.linearGradient.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.linearGradient.cljs$lang$applyTo = (function (seq44449){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44449));
}));


dumdom.dom.mask = (function dumdom$dom$mask(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44932 = arguments.length;
var i__5727__auto___44933 = (0);
while(true){
if((i__5727__auto___44933 < len__5726__auto___44932)){
args__5732__auto__.push((arguments[i__5727__auto___44933]));

var G__44934 = (i__5727__auto___44933 + (1));
i__5727__auto___44933 = G__44934;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.mask.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.mask.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"mask",args__43861__auto__);
}));

(dumdom.dom.mask.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.mask.cljs$lang$applyTo = (function (seq44451){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44451));
}));


dumdom.dom.path = (function dumdom$dom$path(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44935 = arguments.length;
var i__5727__auto___44936 = (0);
while(true){
if((i__5727__auto___44936 < len__5726__auto___44935)){
args__5732__auto__.push((arguments[i__5727__auto___44936]));

var G__44937 = (i__5727__auto___44936 + (1));
i__5727__auto___44936 = G__44937;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.path.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.path.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"path",args__43861__auto__);
}));

(dumdom.dom.path.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.path.cljs$lang$applyTo = (function (seq44455){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44455));
}));


dumdom.dom.pattern = (function dumdom$dom$pattern(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44939 = arguments.length;
var i__5727__auto___44940 = (0);
while(true){
if((i__5727__auto___44940 < len__5726__auto___44939)){
args__5732__auto__.push((arguments[i__5727__auto___44940]));

var G__44941 = (i__5727__auto___44940 + (1));
i__5727__auto___44940 = G__44941;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.pattern.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.pattern.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"pattern",args__43861__auto__);
}));

(dumdom.dom.pattern.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.pattern.cljs$lang$applyTo = (function (seq44459){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44459));
}));


dumdom.dom.polygon = (function dumdom$dom$polygon(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44943 = arguments.length;
var i__5727__auto___44944 = (0);
while(true){
if((i__5727__auto___44944 < len__5726__auto___44943)){
args__5732__auto__.push((arguments[i__5727__auto___44944]));

var G__44945 = (i__5727__auto___44944 + (1));
i__5727__auto___44944 = G__44945;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.polygon.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.polygon.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"polygon",args__43861__auto__);
}));

(dumdom.dom.polygon.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.polygon.cljs$lang$applyTo = (function (seq44460){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44460));
}));


dumdom.dom.polyline = (function dumdom$dom$polyline(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44946 = arguments.length;
var i__5727__auto___44947 = (0);
while(true){
if((i__5727__auto___44947 < len__5726__auto___44946)){
args__5732__auto__.push((arguments[i__5727__auto___44947]));

var G__44948 = (i__5727__auto___44947 + (1));
i__5727__auto___44947 = G__44948;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.polyline.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.polyline.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"polyline",args__43861__auto__);
}));

(dumdom.dom.polyline.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.polyline.cljs$lang$applyTo = (function (seq44461){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44461));
}));


dumdom.dom.radialGradient = (function dumdom$dom$radialGradient(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44949 = arguments.length;
var i__5727__auto___44950 = (0);
while(true){
if((i__5727__auto___44950 < len__5726__auto___44949)){
args__5732__auto__.push((arguments[i__5727__auto___44950]));

var G__44951 = (i__5727__auto___44950 + (1));
i__5727__auto___44950 = G__44951;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.radialGradient.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.radialGradient.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"radialGradient",args__43861__auto__);
}));

(dumdom.dom.radialGradient.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.radialGradient.cljs$lang$applyTo = (function (seq44465){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44465));
}));


dumdom.dom.rect = (function dumdom$dom$rect(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44953 = arguments.length;
var i__5727__auto___44954 = (0);
while(true){
if((i__5727__auto___44954 < len__5726__auto___44953)){
args__5732__auto__.push((arguments[i__5727__auto___44954]));

var G__44956 = (i__5727__auto___44954 + (1));
i__5727__auto___44954 = G__44956;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rect.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rect.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rect",args__43861__auto__);
}));

(dumdom.dom.rect.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rect.cljs$lang$applyTo = (function (seq44468){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44468));
}));


dumdom.dom.stop = (function dumdom$dom$stop(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44960 = arguments.length;
var i__5727__auto___44961 = (0);
while(true){
if((i__5727__auto___44961 < len__5726__auto___44960)){
args__5732__auto__.push((arguments[i__5727__auto___44961]));

var G__44962 = (i__5727__auto___44961 + (1));
i__5727__auto___44961 = G__44962;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.stop.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.stop.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"stop",args__43861__auto__);
}));

(dumdom.dom.stop.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.stop.cljs$lang$applyTo = (function (seq44472){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44472));
}));


dumdom.dom.svg = (function dumdom$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44963 = arguments.length;
var i__5727__auto___44964 = (0);
while(true){
if((i__5727__auto___44964 < len__5726__auto___44963)){
args__5732__auto__.push((arguments[i__5727__auto___44964]));

var G__44965 = (i__5727__auto___44964 + (1));
i__5727__auto___44964 = G__44965;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.svg.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"svg",args__43861__auto__);
}));

(dumdom.dom.svg.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.svg.cljs$lang$applyTo = (function (seq44473){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44473));
}));


dumdom.dom.text = (function dumdom$dom$text(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44971 = arguments.length;
var i__5727__auto___44972 = (0);
while(true){
if((i__5727__auto___44972 < len__5726__auto___44971)){
args__5732__auto__.push((arguments[i__5727__auto___44972]));

var G__44973 = (i__5727__auto___44972 + (1));
i__5727__auto___44972 = G__44973;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.text.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.text.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"text",args__43861__auto__);
}));

(dumdom.dom.text.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.text.cljs$lang$applyTo = (function (seq44474){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44474));
}));


dumdom.dom.tspan = (function dumdom$dom$tspan(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44979 = arguments.length;
var i__5727__auto___44980 = (0);
while(true){
if((i__5727__auto___44980 < len__5726__auto___44979)){
args__5732__auto__.push((arguments[i__5727__auto___44980]));

var G__44981 = (i__5727__auto___44980 + (1));
i__5727__auto___44980 = G__44981;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tspan.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tspan.cljs$core$IFn$_invoke$arity$variadic = (function (args__43861__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tspan",args__43861__auto__);
}));

(dumdom.dom.tspan.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tspan.cljs$lang$applyTo = (function (seq44477){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44477));
}));


dumdom.dom.defined_tags = cljs.core.PersistentHashMap.fromArrays([dumdom.dom.form,dumdom.dom.audio,dumdom.dom.input,dumdom.dom.menuitem,dumdom.dom.radialGradient,dumdom.dom.base,dumdom.dom.h1,dumdom.dom.embed,dumdom.dom.h3,dumdom.dom.body,dumdom.dom.keygen,dumdom.dom.progress,dumdom.dom.main,dumdom.dom.cite,dumdom.dom.rect,dumdom.dom.polyline,dumdom.dom.map,dumdom.dom.object,dumdom.dom.i,dumdom.dom.p,dumdom.dom.nav,dumdom.dom.ruby,dumdom.dom.a,dumdom.dom.menu,dumdom.dom.blockquote,dumdom.dom.img,dumdom.dom.text,dumdom.dom.span,dumdom.dom.track,dumdom.dom.data,dumdom.dom.u,dumdom.dom.dl,dumdom.dom.select,dumdom.dom.polygon,dumdom.dom.pattern,dumdom.dom.html,dumdom.dom.thead,dumdom.dom.path,dumdom.dom.del,dumdom.dom.fieldset,dumdom.dom.aside,dumdom.dom.figure,dumdom.dom.figcaption,dumdom.dom.mask,dumdom.dom.q,dumdom.dom.bdi,dumdom.dom.video,dumdom.dom.address,dumdom.dom.caption,dumdom.dom.dd,dumdom.dom.rp,dumdom.dom.hr,dumdom.dom.meta,dumdom.dom.tbody,dumdom.dom.table,dumdom.dom.pre,dumdom.dom.ul,dumdom.dom.sup,dumdom.dom.dfn,dumdom.dom.sub,dumdom.dom.mark,dumdom.dom.script,dumdom.dom.big,dumdom.dom.button,dumdom.dom.wbr,dumdom.dom.strong,dumdom.dom.li,dumdom.dom.dt,dumdom.dom.td,dumdom.dom.tr,dumdom.dom.circle,dumdom.dom.section,dumdom.dom.th,dumdom.dom.time,dumdom.dom.optgroup,dumdom.dom.iframe,dumdom.dom.legend,dumdom.dom.em,dumdom.dom.kbd,dumdom.dom.article,dumdom.dom.clipPath,dumdom.dom.abbr,dumdom.dom.source,dumdom.dom.output,dumdom.dom.header,dumdom.dom.datalist,dumdom.dom.tfoot,dumdom.dom.s,dumdom.dom.ins,dumdom.dom.footer,dumdom.dom.title,dumdom.dom.h5,dumdom.dom.canvas,dumdom.dom.param,dumdom.dom.div,dumdom.dom.option,dumdom.dom.summary,dumdom.dom.samp,dumdom.dom.small,dumdom.dom.style,dumdom.dom.textarea,dumdom.dom.h4,dumdom.dom.head,dumdom.dom.g,dumdom.dom.stop,dumdom.dom.var$,dumdom.dom.tspan,dumdom.dom.ol,dumdom.dom.details,dumdom.dom.line,dumdom.dom.col,dumdom.dom.label,dumdom.dom.rt,dumdom.dom.h6,dumdom.dom.link,dumdom.dom.defs,dumdom.dom.colgroup,dumdom.dom.meter,dumdom.dom.bdo,dumdom.dom.b,dumdom.dom.svg,dumdom.dom.ellipse,dumdom.dom.code,dumdom.dom.linearGradient,dumdom.dom.noscript,dumdom.dom.h2,dumdom.dom.area,dumdom.dom.br,dumdom.dom.image],[dumdom.dom.form,dumdom.dom.audio,dumdom.dom.input,dumdom.dom.menuitem,dumdom.dom.radialGradient,dumdom.dom.base,dumdom.dom.h1,dumdom.dom.embed,dumdom.dom.h3,dumdom.dom.body,dumdom.dom.keygen,dumdom.dom.progress,dumdom.dom.main,dumdom.dom.cite,dumdom.dom.rect,dumdom.dom.polyline,dumdom.dom.map,dumdom.dom.object,dumdom.dom.i,dumdom.dom.p,dumdom.dom.nav,dumdom.dom.ruby,dumdom.dom.a,dumdom.dom.menu,dumdom.dom.blockquote,dumdom.dom.img,dumdom.dom.text,dumdom.dom.span,dumdom.dom.track,dumdom.dom.data,dumdom.dom.u,dumdom.dom.dl,dumdom.dom.select,dumdom.dom.polygon,dumdom.dom.pattern,dumdom.dom.html,dumdom.dom.thead,dumdom.dom.path,dumdom.dom.del,dumdom.dom.fieldset,dumdom.dom.aside,dumdom.dom.figure,dumdom.dom.figcaption,dumdom.dom.mask,dumdom.dom.q,dumdom.dom.bdi,dumdom.dom.video,dumdom.dom.address,dumdom.dom.caption,dumdom.dom.dd,dumdom.dom.rp,dumdom.dom.hr,dumdom.dom.meta,dumdom.dom.tbody,dumdom.dom.table,dumdom.dom.pre,dumdom.dom.ul,dumdom.dom.sup,dumdom.dom.dfn,dumdom.dom.sub,dumdom.dom.mark,dumdom.dom.script,dumdom.dom.big,dumdom.dom.button,dumdom.dom.wbr,dumdom.dom.strong,dumdom.dom.li,dumdom.dom.dt,dumdom.dom.td,dumdom.dom.tr,dumdom.dom.circle,dumdom.dom.section,dumdom.dom.th,dumdom.dom.time,dumdom.dom.optgroup,dumdom.dom.iframe,dumdom.dom.legend,dumdom.dom.em,dumdom.dom.kbd,dumdom.dom.article,dumdom.dom.clipPath,dumdom.dom.abbr,dumdom.dom.source,dumdom.dom.output,dumdom.dom.header,dumdom.dom.datalist,dumdom.dom.tfoot,dumdom.dom.s,dumdom.dom.ins,dumdom.dom.footer,dumdom.dom.title,dumdom.dom.h5,dumdom.dom.canvas,dumdom.dom.param,dumdom.dom.div,dumdom.dom.option,dumdom.dom.summary,dumdom.dom.samp,dumdom.dom.small,dumdom.dom.style,dumdom.dom.textarea,dumdom.dom.h4,dumdom.dom.head,dumdom.dom.g,dumdom.dom.stop,dumdom.dom.var$,dumdom.dom.tspan,dumdom.dom.ol,dumdom.dom.details,dumdom.dom.line,dumdom.dom.col,dumdom.dom.label,dumdom.dom.rt,dumdom.dom.h6,dumdom.dom.link,dumdom.dom.defs,dumdom.dom.colgroup,dumdom.dom.meter,dumdom.dom.bdo,dumdom.dom.b,dumdom.dom.svg,dumdom.dom.ellipse,dumdom.dom.code,dumdom.dom.linearGradient,dumdom.dom.noscript,dumdom.dom.h2,dumdom.dom.area,dumdom.dom.br,dumdom.dom.image]);

//# sourceMappingURL=dumdom.dom.js.map
