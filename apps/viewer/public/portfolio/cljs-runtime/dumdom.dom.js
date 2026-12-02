goog.provide('dumdom.dom');
/**
 * Creates a virtual DOM element component of the specified type with attributes
 *   and optional children. Returns a function that renders the virtual DOM. This
 *   function expects a vector path and a key that addresses the component.
 */
dumdom.dom.el = (function dumdom$dom$el(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44093 = arguments.length;
var i__5727__auto___44094 = (0);
while(true){
if((i__5727__auto___44094 < len__5726__auto___44093)){
args__5732__auto__.push((arguments[i__5727__auto___44094]));

var G__44095 = (i__5727__auto___44094 + (1));
i__5727__auto___44094 = G__44095;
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
(dumdom.dom.el.cljs$lang$applyTo = (function (seq42892){
var G__42893 = cljs.core.first(seq42892);
var seq42892__$1 = cljs.core.next(seq42892);
var G__42894 = cljs.core.first(seq42892__$1);
var seq42892__$2 = cljs.core.next(seq42892__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__42893,G__42894,seq42892__$2);
}));

dumdom.dom.a = (function dumdom$dom$a(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44097 = arguments.length;
var i__5727__auto___44099 = (0);
while(true){
if((i__5727__auto___44099 < len__5726__auto___44097)){
args__5732__auto__.push((arguments[i__5727__auto___44099]));

var G__44101 = (i__5727__auto___44099 + (1));
i__5727__auto___44099 = G__44101;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.a.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.a.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"a",args__42875__auto__);
}));

(dumdom.dom.a.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.a.cljs$lang$applyTo = (function (seq42922){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42922));
}));


dumdom.dom.abbr = (function dumdom$dom$abbr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44105 = arguments.length;
var i__5727__auto___44106 = (0);
while(true){
if((i__5727__auto___44106 < len__5726__auto___44105)){
args__5732__auto__.push((arguments[i__5727__auto___44106]));

var G__44107 = (i__5727__auto___44106 + (1));
i__5727__auto___44106 = G__44107;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.abbr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.abbr.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"abbr",args__42875__auto__);
}));

(dumdom.dom.abbr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.abbr.cljs$lang$applyTo = (function (seq42926){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42926));
}));


dumdom.dom.address = (function dumdom$dom$address(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44114 = arguments.length;
var i__5727__auto___44115 = (0);
while(true){
if((i__5727__auto___44115 < len__5726__auto___44114)){
args__5732__auto__.push((arguments[i__5727__auto___44115]));

var G__44116 = (i__5727__auto___44115 + (1));
i__5727__auto___44115 = G__44116;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.address.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.address.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"address",args__42875__auto__);
}));

(dumdom.dom.address.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.address.cljs$lang$applyTo = (function (seq42927){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42927));
}));


dumdom.dom.area = (function dumdom$dom$area(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44121 = arguments.length;
var i__5727__auto___44123 = (0);
while(true){
if((i__5727__auto___44123 < len__5726__auto___44121)){
args__5732__auto__.push((arguments[i__5727__auto___44123]));

var G__44124 = (i__5727__auto___44123 + (1));
i__5727__auto___44123 = G__44124;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.area.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.area.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"area",args__42875__auto__);
}));

(dumdom.dom.area.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.area.cljs$lang$applyTo = (function (seq42941){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42941));
}));


dumdom.dom.article = (function dumdom$dom$article(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44126 = arguments.length;
var i__5727__auto___44127 = (0);
while(true){
if((i__5727__auto___44127 < len__5726__auto___44126)){
args__5732__auto__.push((arguments[i__5727__auto___44127]));

var G__44128 = (i__5727__auto___44127 + (1));
i__5727__auto___44127 = G__44128;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.article.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.article.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"article",args__42875__auto__);
}));

(dumdom.dom.article.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.article.cljs$lang$applyTo = (function (seq42952){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42952));
}));


dumdom.dom.aside = (function dumdom$dom$aside(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44130 = arguments.length;
var i__5727__auto___44131 = (0);
while(true){
if((i__5727__auto___44131 < len__5726__auto___44130)){
args__5732__auto__.push((arguments[i__5727__auto___44131]));

var G__44132 = (i__5727__auto___44131 + (1));
i__5727__auto___44131 = G__44132;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.aside.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.aside.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"aside",args__42875__auto__);
}));

(dumdom.dom.aside.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.aside.cljs$lang$applyTo = (function (seq42977){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42977));
}));


dumdom.dom.audio = (function dumdom$dom$audio(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44136 = arguments.length;
var i__5727__auto___44138 = (0);
while(true){
if((i__5727__auto___44138 < len__5726__auto___44136)){
args__5732__auto__.push((arguments[i__5727__auto___44138]));

var G__44139 = (i__5727__auto___44138 + (1));
i__5727__auto___44138 = G__44139;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.audio.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.audio.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"audio",args__42875__auto__);
}));

(dumdom.dom.audio.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.audio.cljs$lang$applyTo = (function (seq42979){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq42979));
}));


dumdom.dom.b = (function dumdom$dom$b(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44144 = arguments.length;
var i__5727__auto___44145 = (0);
while(true){
if((i__5727__auto___44145 < len__5726__auto___44144)){
args__5732__auto__.push((arguments[i__5727__auto___44145]));

var G__44146 = (i__5727__auto___44145 + (1));
i__5727__auto___44145 = G__44146;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.b.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.b.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"b",args__42875__auto__);
}));

(dumdom.dom.b.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.b.cljs$lang$applyTo = (function (seq43050){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43050));
}));


dumdom.dom.base = (function dumdom$dom$base(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44151 = arguments.length;
var i__5727__auto___44152 = (0);
while(true){
if((i__5727__auto___44152 < len__5726__auto___44151)){
args__5732__auto__.push((arguments[i__5727__auto___44152]));

var G__44153 = (i__5727__auto___44152 + (1));
i__5727__auto___44152 = G__44153;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.base.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.base.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"base",args__42875__auto__);
}));

(dumdom.dom.base.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.base.cljs$lang$applyTo = (function (seq43053){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43053));
}));


dumdom.dom.bdi = (function dumdom$dom$bdi(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44155 = arguments.length;
var i__5727__auto___44156 = (0);
while(true){
if((i__5727__auto___44156 < len__5726__auto___44155)){
args__5732__auto__.push((arguments[i__5727__auto___44156]));

var G__44157 = (i__5727__auto___44156 + (1));
i__5727__auto___44156 = G__44157;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.bdi.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.bdi.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"bdi",args__42875__auto__);
}));

(dumdom.dom.bdi.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.bdi.cljs$lang$applyTo = (function (seq43060){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43060));
}));


dumdom.dom.bdo = (function dumdom$dom$bdo(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44164 = arguments.length;
var i__5727__auto___44167 = (0);
while(true){
if((i__5727__auto___44167 < len__5726__auto___44164)){
args__5732__auto__.push((arguments[i__5727__auto___44167]));

var G__44168 = (i__5727__auto___44167 + (1));
i__5727__auto___44167 = G__44168;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.bdo.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.bdo.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"bdo",args__42875__auto__);
}));

(dumdom.dom.bdo.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.bdo.cljs$lang$applyTo = (function (seq43062){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43062));
}));


dumdom.dom.big = (function dumdom$dom$big(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44170 = arguments.length;
var i__5727__auto___44171 = (0);
while(true){
if((i__5727__auto___44171 < len__5726__auto___44170)){
args__5732__auto__.push((arguments[i__5727__auto___44171]));

var G__44172 = (i__5727__auto___44171 + (1));
i__5727__auto___44171 = G__44172;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.big.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.big.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"big",args__42875__auto__);
}));

(dumdom.dom.big.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.big.cljs$lang$applyTo = (function (seq43069){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43069));
}));


dumdom.dom.blockquote = (function dumdom$dom$blockquote(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44175 = arguments.length;
var i__5727__auto___44176 = (0);
while(true){
if((i__5727__auto___44176 < len__5726__auto___44175)){
args__5732__auto__.push((arguments[i__5727__auto___44176]));

var G__44177 = (i__5727__auto___44176 + (1));
i__5727__auto___44176 = G__44177;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.blockquote.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.blockquote.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"blockquote",args__42875__auto__);
}));

(dumdom.dom.blockquote.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.blockquote.cljs$lang$applyTo = (function (seq43078){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43078));
}));


dumdom.dom.body = (function dumdom$dom$body(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44178 = arguments.length;
var i__5727__auto___44179 = (0);
while(true){
if((i__5727__auto___44179 < len__5726__auto___44178)){
args__5732__auto__.push((arguments[i__5727__auto___44179]));

var G__44180 = (i__5727__auto___44179 + (1));
i__5727__auto___44179 = G__44180;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.body.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.body.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"body",args__42875__auto__);
}));

(dumdom.dom.body.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.body.cljs$lang$applyTo = (function (seq43086){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43086));
}));


dumdom.dom.br = (function dumdom$dom$br(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44187 = arguments.length;
var i__5727__auto___44188 = (0);
while(true){
if((i__5727__auto___44188 < len__5726__auto___44187)){
args__5732__auto__.push((arguments[i__5727__auto___44188]));

var G__44190 = (i__5727__auto___44188 + (1));
i__5727__auto___44188 = G__44190;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.br.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.br.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"br",args__42875__auto__);
}));

(dumdom.dom.br.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.br.cljs$lang$applyTo = (function (seq43094){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43094));
}));


dumdom.dom.button = (function dumdom$dom$button(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44195 = arguments.length;
var i__5727__auto___44197 = (0);
while(true){
if((i__5727__auto___44197 < len__5726__auto___44195)){
args__5732__auto__.push((arguments[i__5727__auto___44197]));

var G__44198 = (i__5727__auto___44197 + (1));
i__5727__auto___44197 = G__44198;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.button.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.button.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"button",args__42875__auto__);
}));

(dumdom.dom.button.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.button.cljs$lang$applyTo = (function (seq43152){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43152));
}));


dumdom.dom.canvas = (function dumdom$dom$canvas(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44201 = arguments.length;
var i__5727__auto___44202 = (0);
while(true){
if((i__5727__auto___44202 < len__5726__auto___44201)){
args__5732__auto__.push((arguments[i__5727__auto___44202]));

var G__44203 = (i__5727__auto___44202 + (1));
i__5727__auto___44202 = G__44203;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.canvas.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.canvas.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"canvas",args__42875__auto__);
}));

(dumdom.dom.canvas.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.canvas.cljs$lang$applyTo = (function (seq43166){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43166));
}));


dumdom.dom.caption = (function dumdom$dom$caption(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44204 = arguments.length;
var i__5727__auto___44205 = (0);
while(true){
if((i__5727__auto___44205 < len__5726__auto___44204)){
args__5732__auto__.push((arguments[i__5727__auto___44205]));

var G__44206 = (i__5727__auto___44205 + (1));
i__5727__auto___44205 = G__44206;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.caption.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.caption.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"caption",args__42875__auto__);
}));

(dumdom.dom.caption.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.caption.cljs$lang$applyTo = (function (seq43177){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43177));
}));


dumdom.dom.cite = (function dumdom$dom$cite(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44209 = arguments.length;
var i__5727__auto___44210 = (0);
while(true){
if((i__5727__auto___44210 < len__5726__auto___44209)){
args__5732__auto__.push((arguments[i__5727__auto___44210]));

var G__44211 = (i__5727__auto___44210 + (1));
i__5727__auto___44210 = G__44211;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.cite.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.cite.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"cite",args__42875__auto__);
}));

(dumdom.dom.cite.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.cite.cljs$lang$applyTo = (function (seq43204){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43204));
}));


dumdom.dom.code = (function dumdom$dom$code(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44212 = arguments.length;
var i__5727__auto___44213 = (0);
while(true){
if((i__5727__auto___44213 < len__5726__auto___44212)){
args__5732__auto__.push((arguments[i__5727__auto___44213]));

var G__44216 = (i__5727__auto___44213 + (1));
i__5727__auto___44213 = G__44216;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.code.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.code.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"code",args__42875__auto__);
}));

(dumdom.dom.code.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.code.cljs$lang$applyTo = (function (seq43241){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43241));
}));


dumdom.dom.col = (function dumdom$dom$col(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44233 = arguments.length;
var i__5727__auto___44234 = (0);
while(true){
if((i__5727__auto___44234 < len__5726__auto___44233)){
args__5732__auto__.push((arguments[i__5727__auto___44234]));

var G__44237 = (i__5727__auto___44234 + (1));
i__5727__auto___44234 = G__44237;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.col.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.col.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"col",args__42875__auto__);
}));

(dumdom.dom.col.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.col.cljs$lang$applyTo = (function (seq43253){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43253));
}));


dumdom.dom.colgroup = (function dumdom$dom$colgroup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44246 = arguments.length;
var i__5727__auto___44248 = (0);
while(true){
if((i__5727__auto___44248 < len__5726__auto___44246)){
args__5732__auto__.push((arguments[i__5727__auto___44248]));

var G__44249 = (i__5727__auto___44248 + (1));
i__5727__auto___44248 = G__44249;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.colgroup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.colgroup.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"colgroup",args__42875__auto__);
}));

(dumdom.dom.colgroup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.colgroup.cljs$lang$applyTo = (function (seq43270){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43270));
}));


dumdom.dom.data = (function dumdom$dom$data(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44251 = arguments.length;
var i__5727__auto___44253 = (0);
while(true){
if((i__5727__auto___44253 < len__5726__auto___44251)){
args__5732__auto__.push((arguments[i__5727__auto___44253]));

var G__44254 = (i__5727__auto___44253 + (1));
i__5727__auto___44253 = G__44254;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.data.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.data.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"data",args__42875__auto__);
}));

(dumdom.dom.data.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.data.cljs$lang$applyTo = (function (seq43273){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43273));
}));


dumdom.dom.datalist = (function dumdom$dom$datalist(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44262 = arguments.length;
var i__5727__auto___44263 = (0);
while(true){
if((i__5727__auto___44263 < len__5726__auto___44262)){
args__5732__auto__.push((arguments[i__5727__auto___44263]));

var G__44266 = (i__5727__auto___44263 + (1));
i__5727__auto___44263 = G__44266;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.datalist.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.datalist.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"datalist",args__42875__auto__);
}));

(dumdom.dom.datalist.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.datalist.cljs$lang$applyTo = (function (seq43274){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43274));
}));


dumdom.dom.dd = (function dumdom$dom$dd(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44267 = arguments.length;
var i__5727__auto___44268 = (0);
while(true){
if((i__5727__auto___44268 < len__5726__auto___44267)){
args__5732__auto__.push((arguments[i__5727__auto___44268]));

var G__44269 = (i__5727__auto___44268 + (1));
i__5727__auto___44268 = G__44269;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dd.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dd.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dd",args__42875__auto__);
}));

(dumdom.dom.dd.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dd.cljs$lang$applyTo = (function (seq43303){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43303));
}));


dumdom.dom.del = (function dumdom$dom$del(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44271 = arguments.length;
var i__5727__auto___44272 = (0);
while(true){
if((i__5727__auto___44272 < len__5726__auto___44271)){
args__5732__auto__.push((arguments[i__5727__auto___44272]));

var G__44273 = (i__5727__auto___44272 + (1));
i__5727__auto___44272 = G__44273;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.del.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.del.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"del",args__42875__auto__);
}));

(dumdom.dom.del.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.del.cljs$lang$applyTo = (function (seq43312){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43312));
}));


dumdom.dom.details = (function dumdom$dom$details(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44278 = arguments.length;
var i__5727__auto___44279 = (0);
while(true){
if((i__5727__auto___44279 < len__5726__auto___44278)){
args__5732__auto__.push((arguments[i__5727__auto___44279]));

var G__44280 = (i__5727__auto___44279 + (1));
i__5727__auto___44279 = G__44280;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.details.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.details.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"details",args__42875__auto__);
}));

(dumdom.dom.details.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.details.cljs$lang$applyTo = (function (seq43330){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43330));
}));


dumdom.dom.dfn = (function dumdom$dom$dfn(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44282 = arguments.length;
var i__5727__auto___44283 = (0);
while(true){
if((i__5727__auto___44283 < len__5726__auto___44282)){
args__5732__auto__.push((arguments[i__5727__auto___44283]));

var G__44284 = (i__5727__auto___44283 + (1));
i__5727__auto___44283 = G__44284;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dfn.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dfn.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dfn",args__42875__auto__);
}));

(dumdom.dom.dfn.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dfn.cljs$lang$applyTo = (function (seq43334){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43334));
}));


dumdom.dom.div = (function dumdom$dom$div(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44288 = arguments.length;
var i__5727__auto___44289 = (0);
while(true){
if((i__5727__auto___44289 < len__5726__auto___44288)){
args__5732__auto__.push((arguments[i__5727__auto___44289]));

var G__44290 = (i__5727__auto___44289 + (1));
i__5727__auto___44289 = G__44290;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.div.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.div.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"div",args__42875__auto__);
}));

(dumdom.dom.div.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.div.cljs$lang$applyTo = (function (seq43338){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43338));
}));


dumdom.dom.dl = (function dumdom$dom$dl(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44301 = arguments.length;
var i__5727__auto___44303 = (0);
while(true){
if((i__5727__auto___44303 < len__5726__auto___44301)){
args__5732__auto__.push((arguments[i__5727__auto___44303]));

var G__44304 = (i__5727__auto___44303 + (1));
i__5727__auto___44303 = G__44304;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dl.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dl.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dl",args__42875__auto__);
}));

(dumdom.dom.dl.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dl.cljs$lang$applyTo = (function (seq43351){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43351));
}));


dumdom.dom.dt = (function dumdom$dom$dt(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44305 = arguments.length;
var i__5727__auto___44306 = (0);
while(true){
if((i__5727__auto___44306 < len__5726__auto___44305)){
args__5732__auto__.push((arguments[i__5727__auto___44306]));

var G__44308 = (i__5727__auto___44306 + (1));
i__5727__auto___44306 = G__44308;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.dt.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.dt.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"dt",args__42875__auto__);
}));

(dumdom.dom.dt.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.dt.cljs$lang$applyTo = (function (seq43366){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43366));
}));


dumdom.dom.em = (function dumdom$dom$em(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44309 = arguments.length;
var i__5727__auto___44310 = (0);
while(true){
if((i__5727__auto___44310 < len__5726__auto___44309)){
args__5732__auto__.push((arguments[i__5727__auto___44310]));

var G__44312 = (i__5727__auto___44310 + (1));
i__5727__auto___44310 = G__44312;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.em.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.em.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"em",args__42875__auto__);
}));

(dumdom.dom.em.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.em.cljs$lang$applyTo = (function (seq43379){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43379));
}));


dumdom.dom.embed = (function dumdom$dom$embed(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44317 = arguments.length;
var i__5727__auto___44319 = (0);
while(true){
if((i__5727__auto___44319 < len__5726__auto___44317)){
args__5732__auto__.push((arguments[i__5727__auto___44319]));

var G__44320 = (i__5727__auto___44319 + (1));
i__5727__auto___44319 = G__44320;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.embed.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.embed.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"embed",args__42875__auto__);
}));

(dumdom.dom.embed.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.embed.cljs$lang$applyTo = (function (seq43381){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43381));
}));


dumdom.dom.fieldset = (function dumdom$dom$fieldset(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44322 = arguments.length;
var i__5727__auto___44324 = (0);
while(true){
if((i__5727__auto___44324 < len__5726__auto___44322)){
args__5732__auto__.push((arguments[i__5727__auto___44324]));

var G__44325 = (i__5727__auto___44324 + (1));
i__5727__auto___44324 = G__44325;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.fieldset.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.fieldset.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"fieldset",args__42875__auto__);
}));

(dumdom.dom.fieldset.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.fieldset.cljs$lang$applyTo = (function (seq43395){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43395));
}));


dumdom.dom.figcaption = (function dumdom$dom$figcaption(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44338 = arguments.length;
var i__5727__auto___44339 = (0);
while(true){
if((i__5727__auto___44339 < len__5726__auto___44338)){
args__5732__auto__.push((arguments[i__5727__auto___44339]));

var G__44340 = (i__5727__auto___44339 + (1));
i__5727__auto___44339 = G__44340;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.figcaption.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.figcaption.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"figcaption",args__42875__auto__);
}));

(dumdom.dom.figcaption.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.figcaption.cljs$lang$applyTo = (function (seq43397){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43397));
}));


dumdom.dom.figure = (function dumdom$dom$figure(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44342 = arguments.length;
var i__5727__auto___44344 = (0);
while(true){
if((i__5727__auto___44344 < len__5726__auto___44342)){
args__5732__auto__.push((arguments[i__5727__auto___44344]));

var G__44345 = (i__5727__auto___44344 + (1));
i__5727__auto___44344 = G__44345;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.figure.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.figure.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"figure",args__42875__auto__);
}));

(dumdom.dom.figure.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.figure.cljs$lang$applyTo = (function (seq43399){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43399));
}));


dumdom.dom.footer = (function dumdom$dom$footer(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44348 = arguments.length;
var i__5727__auto___44349 = (0);
while(true){
if((i__5727__auto___44349 < len__5726__auto___44348)){
args__5732__auto__.push((arguments[i__5727__auto___44349]));

var G__44350 = (i__5727__auto___44349 + (1));
i__5727__auto___44349 = G__44350;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.footer.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.footer.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"footer",args__42875__auto__);
}));

(dumdom.dom.footer.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.footer.cljs$lang$applyTo = (function (seq43421){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43421));
}));


dumdom.dom.form = (function dumdom$dom$form(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44352 = arguments.length;
var i__5727__auto___44353 = (0);
while(true){
if((i__5727__auto___44353 < len__5726__auto___44352)){
args__5732__auto__.push((arguments[i__5727__auto___44353]));

var G__44354 = (i__5727__auto___44353 + (1));
i__5727__auto___44353 = G__44354;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.form.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.form.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"form",args__42875__auto__);
}));

(dumdom.dom.form.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.form.cljs$lang$applyTo = (function (seq43424){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43424));
}));


dumdom.dom.h1 = (function dumdom$dom$h1(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44355 = arguments.length;
var i__5727__auto___44356 = (0);
while(true){
if((i__5727__auto___44356 < len__5726__auto___44355)){
args__5732__auto__.push((arguments[i__5727__auto___44356]));

var G__44363 = (i__5727__auto___44356 + (1));
i__5727__auto___44356 = G__44363;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h1.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h1.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h1",args__42875__auto__);
}));

(dumdom.dom.h1.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h1.cljs$lang$applyTo = (function (seq43426){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43426));
}));


dumdom.dom.h2 = (function dumdom$dom$h2(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44366 = arguments.length;
var i__5727__auto___44367 = (0);
while(true){
if((i__5727__auto___44367 < len__5726__auto___44366)){
args__5732__auto__.push((arguments[i__5727__auto___44367]));

var G__44372 = (i__5727__auto___44367 + (1));
i__5727__auto___44367 = G__44372;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h2.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h2.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h2",args__42875__auto__);
}));

(dumdom.dom.h2.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h2.cljs$lang$applyTo = (function (seq43437){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43437));
}));


dumdom.dom.h3 = (function dumdom$dom$h3(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44379 = arguments.length;
var i__5727__auto___44380 = (0);
while(true){
if((i__5727__auto___44380 < len__5726__auto___44379)){
args__5732__auto__.push((arguments[i__5727__auto___44380]));

var G__44381 = (i__5727__auto___44380 + (1));
i__5727__auto___44380 = G__44381;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h3.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h3.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h3",args__42875__auto__);
}));

(dumdom.dom.h3.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h3.cljs$lang$applyTo = (function (seq43440){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43440));
}));


dumdom.dom.h4 = (function dumdom$dom$h4(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44383 = arguments.length;
var i__5727__auto___44384 = (0);
while(true){
if((i__5727__auto___44384 < len__5726__auto___44383)){
args__5732__auto__.push((arguments[i__5727__auto___44384]));

var G__44385 = (i__5727__auto___44384 + (1));
i__5727__auto___44384 = G__44385;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h4.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h4.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h4",args__42875__auto__);
}));

(dumdom.dom.h4.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h4.cljs$lang$applyTo = (function (seq43446){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43446));
}));


dumdom.dom.h5 = (function dumdom$dom$h5(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44387 = arguments.length;
var i__5727__auto___44388 = (0);
while(true){
if((i__5727__auto___44388 < len__5726__auto___44387)){
args__5732__auto__.push((arguments[i__5727__auto___44388]));

var G__44389 = (i__5727__auto___44388 + (1));
i__5727__auto___44388 = G__44389;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h5.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h5.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h5",args__42875__auto__);
}));

(dumdom.dom.h5.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h5.cljs$lang$applyTo = (function (seq43448){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43448));
}));


dumdom.dom.h6 = (function dumdom$dom$h6(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44397 = arguments.length;
var i__5727__auto___44398 = (0);
while(true){
if((i__5727__auto___44398 < len__5726__auto___44397)){
args__5732__auto__.push((arguments[i__5727__auto___44398]));

var G__44400 = (i__5727__auto___44398 + (1));
i__5727__auto___44398 = G__44400;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.h6.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.h6.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"h6",args__42875__auto__);
}));

(dumdom.dom.h6.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.h6.cljs$lang$applyTo = (function (seq43452){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43452));
}));


dumdom.dom.head = (function dumdom$dom$head(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44403 = arguments.length;
var i__5727__auto___44404 = (0);
while(true){
if((i__5727__auto___44404 < len__5726__auto___44403)){
args__5732__auto__.push((arguments[i__5727__auto___44404]));

var G__44405 = (i__5727__auto___44404 + (1));
i__5727__auto___44404 = G__44405;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.head.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.head.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"head",args__42875__auto__);
}));

(dumdom.dom.head.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.head.cljs$lang$applyTo = (function (seq43454){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43454));
}));


dumdom.dom.header = (function dumdom$dom$header(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44408 = arguments.length;
var i__5727__auto___44409 = (0);
while(true){
if((i__5727__auto___44409 < len__5726__auto___44408)){
args__5732__auto__.push((arguments[i__5727__auto___44409]));

var G__44410 = (i__5727__auto___44409 + (1));
i__5727__auto___44409 = G__44410;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.header.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.header.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"header",args__42875__auto__);
}));

(dumdom.dom.header.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.header.cljs$lang$applyTo = (function (seq43459){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43459));
}));


dumdom.dom.hr = (function dumdom$dom$hr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44415 = arguments.length;
var i__5727__auto___44416 = (0);
while(true){
if((i__5727__auto___44416 < len__5726__auto___44415)){
args__5732__auto__.push((arguments[i__5727__auto___44416]));

var G__44417 = (i__5727__auto___44416 + (1));
i__5727__auto___44416 = G__44417;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.hr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.hr.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"hr",args__42875__auto__);
}));

(dumdom.dom.hr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.hr.cljs$lang$applyTo = (function (seq43465){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43465));
}));


dumdom.dom.html = (function dumdom$dom$html(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44418 = arguments.length;
var i__5727__auto___44419 = (0);
while(true){
if((i__5727__auto___44419 < len__5726__auto___44418)){
args__5732__auto__.push((arguments[i__5727__auto___44419]));

var G__44420 = (i__5727__auto___44419 + (1));
i__5727__auto___44419 = G__44420;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.html.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.html.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"html",args__42875__auto__);
}));

(dumdom.dom.html.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.html.cljs$lang$applyTo = (function (seq43472){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43472));
}));


dumdom.dom.i = (function dumdom$dom$i(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44422 = arguments.length;
var i__5727__auto___44423 = (0);
while(true){
if((i__5727__auto___44423 < len__5726__auto___44422)){
args__5732__auto__.push((arguments[i__5727__auto___44423]));

var G__44431 = (i__5727__auto___44423 + (1));
i__5727__auto___44423 = G__44431;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.i.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.i.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"i",args__42875__auto__);
}));

(dumdom.dom.i.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.i.cljs$lang$applyTo = (function (seq43477){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43477));
}));


dumdom.dom.iframe = (function dumdom$dom$iframe(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44437 = arguments.length;
var i__5727__auto___44438 = (0);
while(true){
if((i__5727__auto___44438 < len__5726__auto___44437)){
args__5732__auto__.push((arguments[i__5727__auto___44438]));

var G__44439 = (i__5727__auto___44438 + (1));
i__5727__auto___44438 = G__44439;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.iframe.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.iframe.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"iframe",args__42875__auto__);
}));

(dumdom.dom.iframe.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.iframe.cljs$lang$applyTo = (function (seq43483){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43483));
}));


dumdom.dom.img = (function dumdom$dom$img(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44440 = arguments.length;
var i__5727__auto___44441 = (0);
while(true){
if((i__5727__auto___44441 < len__5726__auto___44440)){
args__5732__auto__.push((arguments[i__5727__auto___44441]));

var G__44444 = (i__5727__auto___44441 + (1));
i__5727__auto___44441 = G__44444;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.img.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.img.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"img",args__42875__auto__);
}));

(dumdom.dom.img.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.img.cljs$lang$applyTo = (function (seq43490){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43490));
}));


dumdom.dom.input = (function dumdom$dom$input(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44447 = arguments.length;
var i__5727__auto___44449 = (0);
while(true){
if((i__5727__auto___44449 < len__5726__auto___44447)){
args__5732__auto__.push((arguments[i__5727__auto___44449]));

var G__44451 = (i__5727__auto___44449 + (1));
i__5727__auto___44449 = G__44451;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.input.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.input.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"input",args__42875__auto__);
}));

(dumdom.dom.input.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.input.cljs$lang$applyTo = (function (seq43491){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43491));
}));


dumdom.dom.ins = (function dumdom$dom$ins(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44455 = arguments.length;
var i__5727__auto___44456 = (0);
while(true){
if((i__5727__auto___44456 < len__5726__auto___44455)){
args__5732__auto__.push((arguments[i__5727__auto___44456]));

var G__44457 = (i__5727__auto___44456 + (1));
i__5727__auto___44456 = G__44457;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ins.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ins.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ins",args__42875__auto__);
}));

(dumdom.dom.ins.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ins.cljs$lang$applyTo = (function (seq43497){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43497));
}));


dumdom.dom.kbd = (function dumdom$dom$kbd(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44464 = arguments.length;
var i__5727__auto___44469 = (0);
while(true){
if((i__5727__auto___44469 < len__5726__auto___44464)){
args__5732__auto__.push((arguments[i__5727__auto___44469]));

var G__44473 = (i__5727__auto___44469 + (1));
i__5727__auto___44469 = G__44473;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.kbd.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.kbd.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"kbd",args__42875__auto__);
}));

(dumdom.dom.kbd.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.kbd.cljs$lang$applyTo = (function (seq43510){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43510));
}));


dumdom.dom.keygen = (function dumdom$dom$keygen(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44480 = arguments.length;
var i__5727__auto___44481 = (0);
while(true){
if((i__5727__auto___44481 < len__5726__auto___44480)){
args__5732__auto__.push((arguments[i__5727__auto___44481]));

var G__44483 = (i__5727__auto___44481 + (1));
i__5727__auto___44481 = G__44483;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.keygen.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.keygen.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"keygen",args__42875__auto__);
}));

(dumdom.dom.keygen.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.keygen.cljs$lang$applyTo = (function (seq43518){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43518));
}));


dumdom.dom.label = (function dumdom$dom$label(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44484 = arguments.length;
var i__5727__auto___44485 = (0);
while(true){
if((i__5727__auto___44485 < len__5726__auto___44484)){
args__5732__auto__.push((arguments[i__5727__auto___44485]));

var G__44486 = (i__5727__auto___44485 + (1));
i__5727__auto___44485 = G__44486;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.label.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.label.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"label",args__42875__auto__);
}));

(dumdom.dom.label.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.label.cljs$lang$applyTo = (function (seq43536){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43536));
}));


dumdom.dom.legend = (function dumdom$dom$legend(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44487 = arguments.length;
var i__5727__auto___44488 = (0);
while(true){
if((i__5727__auto___44488 < len__5726__auto___44487)){
args__5732__auto__.push((arguments[i__5727__auto___44488]));

var G__44489 = (i__5727__auto___44488 + (1));
i__5727__auto___44488 = G__44489;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.legend.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.legend.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"legend",args__42875__auto__);
}));

(dumdom.dom.legend.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.legend.cljs$lang$applyTo = (function (seq43543){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43543));
}));


dumdom.dom.li = (function dumdom$dom$li(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44495 = arguments.length;
var i__5727__auto___44496 = (0);
while(true){
if((i__5727__auto___44496 < len__5726__auto___44495)){
args__5732__auto__.push((arguments[i__5727__auto___44496]));

var G__44499 = (i__5727__auto___44496 + (1));
i__5727__auto___44496 = G__44499;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.li.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.li.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"li",args__42875__auto__);
}));

(dumdom.dom.li.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.li.cljs$lang$applyTo = (function (seq43575){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43575));
}));


dumdom.dom.link = (function dumdom$dom$link(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44505 = arguments.length;
var i__5727__auto___44506 = (0);
while(true){
if((i__5727__auto___44506 < len__5726__auto___44505)){
args__5732__auto__.push((arguments[i__5727__auto___44506]));

var G__44508 = (i__5727__auto___44506 + (1));
i__5727__auto___44506 = G__44508;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.link.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.link.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"link",args__42875__auto__);
}));

(dumdom.dom.link.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.link.cljs$lang$applyTo = (function (seq43586){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43586));
}));


dumdom.dom.main = (function dumdom$dom$main(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44509 = arguments.length;
var i__5727__auto___44510 = (0);
while(true){
if((i__5727__auto___44510 < len__5726__auto___44509)){
args__5732__auto__.push((arguments[i__5727__auto___44510]));

var G__44511 = (i__5727__auto___44510 + (1));
i__5727__auto___44510 = G__44511;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.main.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.main.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"main",args__42875__auto__);
}));

(dumdom.dom.main.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.main.cljs$lang$applyTo = (function (seq43641){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43641));
}));


dumdom.dom.map = (function dumdom$dom$map(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44512 = arguments.length;
var i__5727__auto___44513 = (0);
while(true){
if((i__5727__auto___44513 < len__5726__auto___44512)){
args__5732__auto__.push((arguments[i__5727__auto___44513]));

var G__44514 = (i__5727__auto___44513 + (1));
i__5727__auto___44513 = G__44514;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.map.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.map.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"map",args__42875__auto__);
}));

(dumdom.dom.map.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.map.cljs$lang$applyTo = (function (seq43673){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43673));
}));


dumdom.dom.mark = (function dumdom$dom$mark(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44519 = arguments.length;
var i__5727__auto___44520 = (0);
while(true){
if((i__5727__auto___44520 < len__5726__auto___44519)){
args__5732__auto__.push((arguments[i__5727__auto___44520]));

var G__44521 = (i__5727__auto___44520 + (1));
i__5727__auto___44520 = G__44521;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.mark.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.mark.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"mark",args__42875__auto__);
}));

(dumdom.dom.mark.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.mark.cljs$lang$applyTo = (function (seq43714){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43714));
}));


dumdom.dom.menu = (function dumdom$dom$menu(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44522 = arguments.length;
var i__5727__auto___44523 = (0);
while(true){
if((i__5727__auto___44523 < len__5726__auto___44522)){
args__5732__auto__.push((arguments[i__5727__auto___44523]));

var G__44526 = (i__5727__auto___44523 + (1));
i__5727__auto___44523 = G__44526;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.menu.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.menu.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"menu",args__42875__auto__);
}));

(dumdom.dom.menu.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.menu.cljs$lang$applyTo = (function (seq43769){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43769));
}));


dumdom.dom.menuitem = (function dumdom$dom$menuitem(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44533 = arguments.length;
var i__5727__auto___44534 = (0);
while(true){
if((i__5727__auto___44534 < len__5726__auto___44533)){
args__5732__auto__.push((arguments[i__5727__auto___44534]));

var G__44535 = (i__5727__auto___44534 + (1));
i__5727__auto___44534 = G__44535;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.menuitem.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.menuitem.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"menuitem",args__42875__auto__);
}));

(dumdom.dom.menuitem.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.menuitem.cljs$lang$applyTo = (function (seq43786){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43786));
}));


dumdom.dom.meta = (function dumdom$dom$meta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44540 = arguments.length;
var i__5727__auto___44541 = (0);
while(true){
if((i__5727__auto___44541 < len__5726__auto___44540)){
args__5732__auto__.push((arguments[i__5727__auto___44541]));

var G__44543 = (i__5727__auto___44541 + (1));
i__5727__auto___44541 = G__44543;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.meta.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.meta.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"meta",args__42875__auto__);
}));

(dumdom.dom.meta.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.meta.cljs$lang$applyTo = (function (seq43812){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43812));
}));


dumdom.dom.meter = (function dumdom$dom$meter(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44544 = arguments.length;
var i__5727__auto___44545 = (0);
while(true){
if((i__5727__auto___44545 < len__5726__auto___44544)){
args__5732__auto__.push((arguments[i__5727__auto___44545]));

var G__44546 = (i__5727__auto___44545 + (1));
i__5727__auto___44545 = G__44546;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.meter.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.meter.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"meter",args__42875__auto__);
}));

(dumdom.dom.meter.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.meter.cljs$lang$applyTo = (function (seq43820){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43820));
}));


dumdom.dom.nav = (function dumdom$dom$nav(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44550 = arguments.length;
var i__5727__auto___44551 = (0);
while(true){
if((i__5727__auto___44551 < len__5726__auto___44550)){
args__5732__auto__.push((arguments[i__5727__auto___44551]));

var G__44552 = (i__5727__auto___44551 + (1));
i__5727__auto___44551 = G__44552;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.nav.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.nav.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"nav",args__42875__auto__);
}));

(dumdom.dom.nav.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.nav.cljs$lang$applyTo = (function (seq43824){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43824));
}));


dumdom.dom.noscript = (function dumdom$dom$noscript(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44556 = arguments.length;
var i__5727__auto___44557 = (0);
while(true){
if((i__5727__auto___44557 < len__5726__auto___44556)){
args__5732__auto__.push((arguments[i__5727__auto___44557]));

var G__44558 = (i__5727__auto___44557 + (1));
i__5727__auto___44557 = G__44558;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.noscript.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.noscript.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"noscript",args__42875__auto__);
}));

(dumdom.dom.noscript.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.noscript.cljs$lang$applyTo = (function (seq43832){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43832));
}));


dumdom.dom.object = (function dumdom$dom$object(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44567 = arguments.length;
var i__5727__auto___44568 = (0);
while(true){
if((i__5727__auto___44568 < len__5726__auto___44567)){
args__5732__auto__.push((arguments[i__5727__auto___44568]));

var G__44569 = (i__5727__auto___44568 + (1));
i__5727__auto___44568 = G__44569;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.object.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.object.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"object",args__42875__auto__);
}));

(dumdom.dom.object.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.object.cljs$lang$applyTo = (function (seq43836){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43836));
}));


dumdom.dom.ol = (function dumdom$dom$ol(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44570 = arguments.length;
var i__5727__auto___44571 = (0);
while(true){
if((i__5727__auto___44571 < len__5726__auto___44570)){
args__5732__auto__.push((arguments[i__5727__auto___44571]));

var G__44572 = (i__5727__auto___44571 + (1));
i__5727__auto___44571 = G__44572;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ol.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ol.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ol",args__42875__auto__);
}));

(dumdom.dom.ol.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ol.cljs$lang$applyTo = (function (seq43837){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43837));
}));


dumdom.dom.optgroup = (function dumdom$dom$optgroup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44573 = arguments.length;
var i__5727__auto___44574 = (0);
while(true){
if((i__5727__auto___44574 < len__5726__auto___44573)){
args__5732__auto__.push((arguments[i__5727__auto___44574]));

var G__44575 = (i__5727__auto___44574 + (1));
i__5727__auto___44574 = G__44575;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.optgroup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.optgroup.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"optgroup",args__42875__auto__);
}));

(dumdom.dom.optgroup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.optgroup.cljs$lang$applyTo = (function (seq43841){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43841));
}));


dumdom.dom.option = (function dumdom$dom$option(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44577 = arguments.length;
var i__5727__auto___44578 = (0);
while(true){
if((i__5727__auto___44578 < len__5726__auto___44577)){
args__5732__auto__.push((arguments[i__5727__auto___44578]));

var G__44579 = (i__5727__auto___44578 + (1));
i__5727__auto___44578 = G__44579;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.option.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.option.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"option",args__42875__auto__);
}));

(dumdom.dom.option.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.option.cljs$lang$applyTo = (function (seq43851){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43851));
}));


dumdom.dom.output = (function dumdom$dom$output(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44580 = arguments.length;
var i__5727__auto___44581 = (0);
while(true){
if((i__5727__auto___44581 < len__5726__auto___44580)){
args__5732__auto__.push((arguments[i__5727__auto___44581]));

var G__44584 = (i__5727__auto___44581 + (1));
i__5727__auto___44581 = G__44584;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.output.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.output.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"output",args__42875__auto__);
}));

(dumdom.dom.output.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.output.cljs$lang$applyTo = (function (seq43853){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43853));
}));


dumdom.dom.p = (function dumdom$dom$p(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44591 = arguments.length;
var i__5727__auto___44592 = (0);
while(true){
if((i__5727__auto___44592 < len__5726__auto___44591)){
args__5732__auto__.push((arguments[i__5727__auto___44592]));

var G__44596 = (i__5727__auto___44592 + (1));
i__5727__auto___44592 = G__44596;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.p.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.p.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"p",args__42875__auto__);
}));

(dumdom.dom.p.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.p.cljs$lang$applyTo = (function (seq43858){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43858));
}));


dumdom.dom.param = (function dumdom$dom$param(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44602 = arguments.length;
var i__5727__auto___44603 = (0);
while(true){
if((i__5727__auto___44603 < len__5726__auto___44602)){
args__5732__auto__.push((arguments[i__5727__auto___44603]));

var G__44604 = (i__5727__auto___44603 + (1));
i__5727__auto___44603 = G__44604;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.param.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.param.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"param",args__42875__auto__);
}));

(dumdom.dom.param.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.param.cljs$lang$applyTo = (function (seq43862){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43862));
}));


dumdom.dom.pre = (function dumdom$dom$pre(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44608 = arguments.length;
var i__5727__auto___44609 = (0);
while(true){
if((i__5727__auto___44609 < len__5726__auto___44608)){
args__5732__auto__.push((arguments[i__5727__auto___44609]));

var G__44610 = (i__5727__auto___44609 + (1));
i__5727__auto___44609 = G__44610;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.pre.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.pre.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"pre",args__42875__auto__);
}));

(dumdom.dom.pre.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.pre.cljs$lang$applyTo = (function (seq43866){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43866));
}));


dumdom.dom.progress = (function dumdom$dom$progress(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44612 = arguments.length;
var i__5727__auto___44613 = (0);
while(true){
if((i__5727__auto___44613 < len__5726__auto___44612)){
args__5732__auto__.push((arguments[i__5727__auto___44613]));

var G__44614 = (i__5727__auto___44613 + (1));
i__5727__auto___44613 = G__44614;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.progress.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.progress.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"progress",args__42875__auto__);
}));

(dumdom.dom.progress.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.progress.cljs$lang$applyTo = (function (seq43869){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43869));
}));


dumdom.dom.q = (function dumdom$dom$q(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44619 = arguments.length;
var i__5727__auto___44620 = (0);
while(true){
if((i__5727__auto___44620 < len__5726__auto___44619)){
args__5732__auto__.push((arguments[i__5727__auto___44620]));

var G__44622 = (i__5727__auto___44620 + (1));
i__5727__auto___44620 = G__44622;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.q.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.q.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"q",args__42875__auto__);
}));

(dumdom.dom.q.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.q.cljs$lang$applyTo = (function (seq43870){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43870));
}));


dumdom.dom.rp = (function dumdom$dom$rp(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44626 = arguments.length;
var i__5727__auto___44628 = (0);
while(true){
if((i__5727__auto___44628 < len__5726__auto___44626)){
args__5732__auto__.push((arguments[i__5727__auto___44628]));

var G__44631 = (i__5727__auto___44628 + (1));
i__5727__auto___44628 = G__44631;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rp.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rp.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rp",args__42875__auto__);
}));

(dumdom.dom.rp.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rp.cljs$lang$applyTo = (function (seq43872){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43872));
}));


dumdom.dom.rt = (function dumdom$dom$rt(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44635 = arguments.length;
var i__5727__auto___44636 = (0);
while(true){
if((i__5727__auto___44636 < len__5726__auto___44635)){
args__5732__auto__.push((arguments[i__5727__auto___44636]));

var G__44637 = (i__5727__auto___44636 + (1));
i__5727__auto___44636 = G__44637;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rt.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rt.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rt",args__42875__auto__);
}));

(dumdom.dom.rt.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rt.cljs$lang$applyTo = (function (seq43884){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43884));
}));


dumdom.dom.ruby = (function dumdom$dom$ruby(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44639 = arguments.length;
var i__5727__auto___44640 = (0);
while(true){
if((i__5727__auto___44640 < len__5726__auto___44639)){
args__5732__auto__.push((arguments[i__5727__auto___44640]));

var G__44641 = (i__5727__auto___44640 + (1));
i__5727__auto___44640 = G__44641;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ruby.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ruby.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ruby",args__42875__auto__);
}));

(dumdom.dom.ruby.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ruby.cljs$lang$applyTo = (function (seq43892){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43892));
}));


dumdom.dom.s = (function dumdom$dom$s(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44644 = arguments.length;
var i__5727__auto___44645 = (0);
while(true){
if((i__5727__auto___44645 < len__5726__auto___44644)){
args__5732__auto__.push((arguments[i__5727__auto___44645]));

var G__44646 = (i__5727__auto___44645 + (1));
i__5727__auto___44645 = G__44646;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.s.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.s.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"s",args__42875__auto__);
}));

(dumdom.dom.s.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.s.cljs$lang$applyTo = (function (seq43897){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43897));
}));


dumdom.dom.samp = (function dumdom$dom$samp(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44650 = arguments.length;
var i__5727__auto___44653 = (0);
while(true){
if((i__5727__auto___44653 < len__5726__auto___44650)){
args__5732__auto__.push((arguments[i__5727__auto___44653]));

var G__44654 = (i__5727__auto___44653 + (1));
i__5727__auto___44653 = G__44654;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.samp.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.samp.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"samp",args__42875__auto__);
}));

(dumdom.dom.samp.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.samp.cljs$lang$applyTo = (function (seq43898){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43898));
}));


dumdom.dom.script = (function dumdom$dom$script(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44657 = arguments.length;
var i__5727__auto___44658 = (0);
while(true){
if((i__5727__auto___44658 < len__5726__auto___44657)){
args__5732__auto__.push((arguments[i__5727__auto___44658]));

var G__44660 = (i__5727__auto___44658 + (1));
i__5727__auto___44658 = G__44660;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.script.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.script.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"script",args__42875__auto__);
}));

(dumdom.dom.script.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.script.cljs$lang$applyTo = (function (seq43914){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43914));
}));


dumdom.dom.section = (function dumdom$dom$section(var_args){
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
return dumdom.dom.section.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.section.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"section",args__42875__auto__);
}));

(dumdom.dom.section.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.section.cljs$lang$applyTo = (function (seq43918){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43918));
}));


dumdom.dom.select = (function dumdom$dom$select(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44664 = arguments.length;
var i__5727__auto___44665 = (0);
while(true){
if((i__5727__auto___44665 < len__5726__auto___44664)){
args__5732__auto__.push((arguments[i__5727__auto___44665]));

var G__44666 = (i__5727__auto___44665 + (1));
i__5727__auto___44665 = G__44666;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.select.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.select.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"select",args__42875__auto__);
}));

(dumdom.dom.select.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.select.cljs$lang$applyTo = (function (seq43922){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43922));
}));


dumdom.dom.small = (function dumdom$dom$small(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44668 = arguments.length;
var i__5727__auto___44669 = (0);
while(true){
if((i__5727__auto___44669 < len__5726__auto___44668)){
args__5732__auto__.push((arguments[i__5727__auto___44669]));

var G__44670 = (i__5727__auto___44669 + (1));
i__5727__auto___44669 = G__44670;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.small.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.small.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"small",args__42875__auto__);
}));

(dumdom.dom.small.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.small.cljs$lang$applyTo = (function (seq43929){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43929));
}));


dumdom.dom.source = (function dumdom$dom$source(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44681 = arguments.length;
var i__5727__auto___44682 = (0);
while(true){
if((i__5727__auto___44682 < len__5726__auto___44681)){
args__5732__auto__.push((arguments[i__5727__auto___44682]));

var G__44683 = (i__5727__auto___44682 + (1));
i__5727__auto___44682 = G__44683;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.source.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.source.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"source",args__42875__auto__);
}));

(dumdom.dom.source.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.source.cljs$lang$applyTo = (function (seq43930){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43930));
}));


dumdom.dom.span = (function dumdom$dom$span(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44686 = arguments.length;
var i__5727__auto___44687 = (0);
while(true){
if((i__5727__auto___44687 < len__5726__auto___44686)){
args__5732__auto__.push((arguments[i__5727__auto___44687]));

var G__44689 = (i__5727__auto___44687 + (1));
i__5727__auto___44687 = G__44689;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.span.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.span.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"span",args__42875__auto__);
}));

(dumdom.dom.span.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.span.cljs$lang$applyTo = (function (seq43933){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43933));
}));


dumdom.dom.strong = (function dumdom$dom$strong(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44691 = arguments.length;
var i__5727__auto___44692 = (0);
while(true){
if((i__5727__auto___44692 < len__5726__auto___44691)){
args__5732__auto__.push((arguments[i__5727__auto___44692]));

var G__44693 = (i__5727__auto___44692 + (1));
i__5727__auto___44692 = G__44693;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.strong.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.strong.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"strong",args__42875__auto__);
}));

(dumdom.dom.strong.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.strong.cljs$lang$applyTo = (function (seq43934){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43934));
}));


dumdom.dom.style = (function dumdom$dom$style(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44694 = arguments.length;
var i__5727__auto___44696 = (0);
while(true){
if((i__5727__auto___44696 < len__5726__auto___44694)){
args__5732__auto__.push((arguments[i__5727__auto___44696]));

var G__44697 = (i__5727__auto___44696 + (1));
i__5727__auto___44696 = G__44697;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.style.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.style.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"style",args__42875__auto__);
}));

(dumdom.dom.style.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.style.cljs$lang$applyTo = (function (seq43939){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43939));
}));


dumdom.dom.sub = (function dumdom$dom$sub(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44702 = arguments.length;
var i__5727__auto___44704 = (0);
while(true){
if((i__5727__auto___44704 < len__5726__auto___44702)){
args__5732__auto__.push((arguments[i__5727__auto___44704]));

var G__44707 = (i__5727__auto___44704 + (1));
i__5727__auto___44704 = G__44707;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.sub.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.sub.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"sub",args__42875__auto__);
}));

(dumdom.dom.sub.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.sub.cljs$lang$applyTo = (function (seq43942){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43942));
}));


dumdom.dom.summary = (function dumdom$dom$summary(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44709 = arguments.length;
var i__5727__auto___44710 = (0);
while(true){
if((i__5727__auto___44710 < len__5726__auto___44709)){
args__5732__auto__.push((arguments[i__5727__auto___44710]));

var G__44711 = (i__5727__auto___44710 + (1));
i__5727__auto___44710 = G__44711;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.summary.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.summary.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"summary",args__42875__auto__);
}));

(dumdom.dom.summary.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.summary.cljs$lang$applyTo = (function (seq43955){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43955));
}));


dumdom.dom.sup = (function dumdom$dom$sup(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44713 = arguments.length;
var i__5727__auto___44714 = (0);
while(true){
if((i__5727__auto___44714 < len__5726__auto___44713)){
args__5732__auto__.push((arguments[i__5727__auto___44714]));

var G__44716 = (i__5727__auto___44714 + (1));
i__5727__auto___44714 = G__44716;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.sup.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.sup.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"sup",args__42875__auto__);
}));

(dumdom.dom.sup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.sup.cljs$lang$applyTo = (function (seq43962){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43962));
}));


dumdom.dom.table = (function dumdom$dom$table(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44717 = arguments.length;
var i__5727__auto___44718 = (0);
while(true){
if((i__5727__auto___44718 < len__5726__auto___44717)){
args__5732__auto__.push((arguments[i__5727__auto___44718]));

var G__44719 = (i__5727__auto___44718 + (1));
i__5727__auto___44718 = G__44719;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.table.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.table.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"table",args__42875__auto__);
}));

(dumdom.dom.table.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.table.cljs$lang$applyTo = (function (seq43963){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43963));
}));


dumdom.dom.tbody = (function dumdom$dom$tbody(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44720 = arguments.length;
var i__5727__auto___44721 = (0);
while(true){
if((i__5727__auto___44721 < len__5726__auto___44720)){
args__5732__auto__.push((arguments[i__5727__auto___44721]));

var G__44722 = (i__5727__auto___44721 + (1));
i__5727__auto___44721 = G__44722;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tbody.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tbody.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tbody",args__42875__auto__);
}));

(dumdom.dom.tbody.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tbody.cljs$lang$applyTo = (function (seq43965){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43965));
}));


dumdom.dom.td = (function dumdom$dom$td(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44723 = arguments.length;
var i__5727__auto___44724 = (0);
while(true){
if((i__5727__auto___44724 < len__5726__auto___44723)){
args__5732__auto__.push((arguments[i__5727__auto___44724]));

var G__44725 = (i__5727__auto___44724 + (1));
i__5727__auto___44724 = G__44725;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.td.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.td.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"td",args__42875__auto__);
}));

(dumdom.dom.td.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.td.cljs$lang$applyTo = (function (seq43968){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43968));
}));


dumdom.dom.textarea = (function dumdom$dom$textarea(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44727 = arguments.length;
var i__5727__auto___44729 = (0);
while(true){
if((i__5727__auto___44729 < len__5726__auto___44727)){
args__5732__auto__.push((arguments[i__5727__auto___44729]));

var G__44730 = (i__5727__auto___44729 + (1));
i__5727__auto___44729 = G__44730;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.textarea.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.textarea.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"textarea",args__42875__auto__);
}));

(dumdom.dom.textarea.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.textarea.cljs$lang$applyTo = (function (seq43972){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43972));
}));


dumdom.dom.tfoot = (function dumdom$dom$tfoot(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44731 = arguments.length;
var i__5727__auto___44732 = (0);
while(true){
if((i__5727__auto___44732 < len__5726__auto___44731)){
args__5732__auto__.push((arguments[i__5727__auto___44732]));

var G__44734 = (i__5727__auto___44732 + (1));
i__5727__auto___44732 = G__44734;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tfoot.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tfoot.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tfoot",args__42875__auto__);
}));

(dumdom.dom.tfoot.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tfoot.cljs$lang$applyTo = (function (seq43980){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43980));
}));


dumdom.dom.th = (function dumdom$dom$th(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44738 = arguments.length;
var i__5727__auto___44739 = (0);
while(true){
if((i__5727__auto___44739 < len__5726__auto___44738)){
args__5732__auto__.push((arguments[i__5727__auto___44739]));

var G__44740 = (i__5727__auto___44739 + (1));
i__5727__auto___44739 = G__44740;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.th.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.th.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"th",args__42875__auto__);
}));

(dumdom.dom.th.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.th.cljs$lang$applyTo = (function (seq43981){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43981));
}));


dumdom.dom.thead = (function dumdom$dom$thead(var_args){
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
return dumdom.dom.thead.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.thead.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"thead",args__42875__auto__);
}));

(dumdom.dom.thead.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.thead.cljs$lang$applyTo = (function (seq43982){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43982));
}));


dumdom.dom.time = (function dumdom$dom$time(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44745 = arguments.length;
var i__5727__auto___44746 = (0);
while(true){
if((i__5727__auto___44746 < len__5726__auto___44745)){
args__5732__auto__.push((arguments[i__5727__auto___44746]));

var G__44749 = (i__5727__auto___44746 + (1));
i__5727__auto___44746 = G__44749;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.time.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.time.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"time",args__42875__auto__);
}));

(dumdom.dom.time.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.time.cljs$lang$applyTo = (function (seq43983){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43983));
}));


dumdom.dom.title = (function dumdom$dom$title(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44751 = arguments.length;
var i__5727__auto___44752 = (0);
while(true){
if((i__5727__auto___44752 < len__5726__auto___44751)){
args__5732__auto__.push((arguments[i__5727__auto___44752]));

var G__44753 = (i__5727__auto___44752 + (1));
i__5727__auto___44752 = G__44753;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.title.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.title.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"title",args__42875__auto__);
}));

(dumdom.dom.title.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.title.cljs$lang$applyTo = (function (seq43984){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43984));
}));


dumdom.dom.tr = (function dumdom$dom$tr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44757 = arguments.length;
var i__5727__auto___44758 = (0);
while(true){
if((i__5727__auto___44758 < len__5726__auto___44757)){
args__5732__auto__.push((arguments[i__5727__auto___44758]));

var G__44760 = (i__5727__auto___44758 + (1));
i__5727__auto___44758 = G__44760;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tr.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tr",args__42875__auto__);
}));

(dumdom.dom.tr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tr.cljs$lang$applyTo = (function (seq43985){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43985));
}));


dumdom.dom.track = (function dumdom$dom$track(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44762 = arguments.length;
var i__5727__auto___44763 = (0);
while(true){
if((i__5727__auto___44763 < len__5726__auto___44762)){
args__5732__auto__.push((arguments[i__5727__auto___44763]));

var G__44766 = (i__5727__auto___44763 + (1));
i__5727__auto___44763 = G__44766;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.track.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.track.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"track",args__42875__auto__);
}));

(dumdom.dom.track.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.track.cljs$lang$applyTo = (function (seq43986){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43986));
}));


dumdom.dom.u = (function dumdom$dom$u(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44772 = arguments.length;
var i__5727__auto___44773 = (0);
while(true){
if((i__5727__auto___44773 < len__5726__auto___44772)){
args__5732__auto__.push((arguments[i__5727__auto___44773]));

var G__44776 = (i__5727__auto___44773 + (1));
i__5727__auto___44773 = G__44776;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.u.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.u.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"u",args__42875__auto__);
}));

(dumdom.dom.u.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.u.cljs$lang$applyTo = (function (seq43991){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43991));
}));


dumdom.dom.ul = (function dumdom$dom$ul(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44782 = arguments.length;
var i__5727__auto___44783 = (0);
while(true){
if((i__5727__auto___44783 < len__5726__auto___44782)){
args__5732__auto__.push((arguments[i__5727__auto___44783]));

var G__44784 = (i__5727__auto___44783 + (1));
i__5727__auto___44783 = G__44784;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ul.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ul.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ul",args__42875__auto__);
}));

(dumdom.dom.ul.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ul.cljs$lang$applyTo = (function (seq43997){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43997));
}));


dumdom.dom.var$ = (function dumdom$dom$var(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44787 = arguments.length;
var i__5727__auto___44788 = (0);
while(true){
if((i__5727__auto___44788 < len__5726__auto___44787)){
args__5732__auto__.push((arguments[i__5727__auto___44788]));

var G__44789 = (i__5727__auto___44788 + (1));
i__5727__auto___44788 = G__44789;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.var$.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.var$.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"var",args__42875__auto__);
}));

(dumdom.dom.var$.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.var$.cljs$lang$applyTo = (function (seq43999){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq43999));
}));


dumdom.dom.video = (function dumdom$dom$video(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44790 = arguments.length;
var i__5727__auto___44791 = (0);
while(true){
if((i__5727__auto___44791 < len__5726__auto___44790)){
args__5732__auto__.push((arguments[i__5727__auto___44791]));

var G__44792 = (i__5727__auto___44791 + (1));
i__5727__auto___44791 = G__44792;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.video.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.video.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"video",args__42875__auto__);
}));

(dumdom.dom.video.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.video.cljs$lang$applyTo = (function (seq44006){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44006));
}));


dumdom.dom.wbr = (function dumdom$dom$wbr(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44794 = arguments.length;
var i__5727__auto___44795 = (0);
while(true){
if((i__5727__auto___44795 < len__5726__auto___44794)){
args__5732__auto__.push((arguments[i__5727__auto___44795]));

var G__44796 = (i__5727__auto___44795 + (1));
i__5727__auto___44795 = G__44796;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.wbr.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.wbr.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"wbr",args__42875__auto__);
}));

(dumdom.dom.wbr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.wbr.cljs$lang$applyTo = (function (seq44009){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44009));
}));


dumdom.dom.circle = (function dumdom$dom$circle(var_args){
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
return dumdom.dom.circle.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.circle.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"circle",args__42875__auto__);
}));

(dumdom.dom.circle.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.circle.cljs$lang$applyTo = (function (seq44031){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44031));
}));


dumdom.dom.clipPath = (function dumdom$dom$clipPath(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44803 = arguments.length;
var i__5727__auto___44805 = (0);
while(true){
if((i__5727__auto___44805 < len__5726__auto___44803)){
args__5732__auto__.push((arguments[i__5727__auto___44805]));

var G__44807 = (i__5727__auto___44805 + (1));
i__5727__auto___44805 = G__44807;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.clipPath.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.clipPath.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"clipPath",args__42875__auto__);
}));

(dumdom.dom.clipPath.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.clipPath.cljs$lang$applyTo = (function (seq44035){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44035));
}));


dumdom.dom.defs = (function dumdom$dom$defs(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44812 = arguments.length;
var i__5727__auto___44813 = (0);
while(true){
if((i__5727__auto___44813 < len__5726__auto___44812)){
args__5732__auto__.push((arguments[i__5727__auto___44813]));

var G__44814 = (i__5727__auto___44813 + (1));
i__5727__auto___44813 = G__44814;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.defs.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.defs.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"defs",args__42875__auto__);
}));

(dumdom.dom.defs.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.defs.cljs$lang$applyTo = (function (seq44046){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44046));
}));


dumdom.dom.ellipse = (function dumdom$dom$ellipse(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44817 = arguments.length;
var i__5727__auto___44818 = (0);
while(true){
if((i__5727__auto___44818 < len__5726__auto___44817)){
args__5732__auto__.push((arguments[i__5727__auto___44818]));

var G__44820 = (i__5727__auto___44818 + (1));
i__5727__auto___44818 = G__44820;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.ellipse.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.ellipse.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"ellipse",args__42875__auto__);
}));

(dumdom.dom.ellipse.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.ellipse.cljs$lang$applyTo = (function (seq44047){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44047));
}));


dumdom.dom.g = (function dumdom$dom$g(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44828 = arguments.length;
var i__5727__auto___44829 = (0);
while(true){
if((i__5727__auto___44829 < len__5726__auto___44828)){
args__5732__auto__.push((arguments[i__5727__auto___44829]));

var G__44830 = (i__5727__auto___44829 + (1));
i__5727__auto___44829 = G__44830;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.g.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.g.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"g",args__42875__auto__);
}));

(dumdom.dom.g.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.g.cljs$lang$applyTo = (function (seq44049){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44049));
}));


dumdom.dom.image = (function dumdom$dom$image(var_args){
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
return dumdom.dom.image.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.image.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"image",args__42875__auto__);
}));

(dumdom.dom.image.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.image.cljs$lang$applyTo = (function (seq44052){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44052));
}));


dumdom.dom.line = (function dumdom$dom$line(var_args){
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
return dumdom.dom.line.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.line.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"line",args__42875__auto__);
}));

(dumdom.dom.line.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.line.cljs$lang$applyTo = (function (seq44054){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44054));
}));


dumdom.dom.linearGradient = (function dumdom$dom$linearGradient(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44838 = arguments.length;
var i__5727__auto___44839 = (0);
while(true){
if((i__5727__auto___44839 < len__5726__auto___44838)){
args__5732__auto__.push((arguments[i__5727__auto___44839]));

var G__44840 = (i__5727__auto___44839 + (1));
i__5727__auto___44839 = G__44840;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.linearGradient.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.linearGradient.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"linearGradient",args__42875__auto__);
}));

(dumdom.dom.linearGradient.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.linearGradient.cljs$lang$applyTo = (function (seq44060){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44060));
}));


dumdom.dom.mask = (function dumdom$dom$mask(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44841 = arguments.length;
var i__5727__auto___44842 = (0);
while(true){
if((i__5727__auto___44842 < len__5726__auto___44841)){
args__5732__auto__.push((arguments[i__5727__auto___44842]));

var G__44843 = (i__5727__auto___44842 + (1));
i__5727__auto___44842 = G__44843;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.mask.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.mask.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"mask",args__42875__auto__);
}));

(dumdom.dom.mask.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.mask.cljs$lang$applyTo = (function (seq44067){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44067));
}));


dumdom.dom.path = (function dumdom$dom$path(var_args){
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
return dumdom.dom.path.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.path.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"path",args__42875__auto__);
}));

(dumdom.dom.path.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.path.cljs$lang$applyTo = (function (seq44069){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44069));
}));


dumdom.dom.pattern = (function dumdom$dom$pattern(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44849 = arguments.length;
var i__5727__auto___44850 = (0);
while(true){
if((i__5727__auto___44850 < len__5726__auto___44849)){
args__5732__auto__.push((arguments[i__5727__auto___44850]));

var G__44851 = (i__5727__auto___44850 + (1));
i__5727__auto___44850 = G__44851;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.pattern.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.pattern.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"pattern",args__42875__auto__);
}));

(dumdom.dom.pattern.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.pattern.cljs$lang$applyTo = (function (seq44070){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44070));
}));


dumdom.dom.polygon = (function dumdom$dom$polygon(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44852 = arguments.length;
var i__5727__auto___44853 = (0);
while(true){
if((i__5727__auto___44853 < len__5726__auto___44852)){
args__5732__auto__.push((arguments[i__5727__auto___44853]));

var G__44854 = (i__5727__auto___44853 + (1));
i__5727__auto___44853 = G__44854;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.polygon.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.polygon.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"polygon",args__42875__auto__);
}));

(dumdom.dom.polygon.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.polygon.cljs$lang$applyTo = (function (seq44071){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44071));
}));


dumdom.dom.polyline = (function dumdom$dom$polyline(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44855 = arguments.length;
var i__5727__auto___44856 = (0);
while(true){
if((i__5727__auto___44856 < len__5726__auto___44855)){
args__5732__auto__.push((arguments[i__5727__auto___44856]));

var G__44857 = (i__5727__auto___44856 + (1));
i__5727__auto___44856 = G__44857;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.polyline.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.polyline.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"polyline",args__42875__auto__);
}));

(dumdom.dom.polyline.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.polyline.cljs$lang$applyTo = (function (seq44072){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44072));
}));


dumdom.dom.radialGradient = (function dumdom$dom$radialGradient(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44859 = arguments.length;
var i__5727__auto___44860 = (0);
while(true){
if((i__5727__auto___44860 < len__5726__auto___44859)){
args__5732__auto__.push((arguments[i__5727__auto___44860]));

var G__44861 = (i__5727__auto___44860 + (1));
i__5727__auto___44860 = G__44861;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.radialGradient.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.radialGradient.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"radialGradient",args__42875__auto__);
}));

(dumdom.dom.radialGradient.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.radialGradient.cljs$lang$applyTo = (function (seq44076){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44076));
}));


dumdom.dom.rect = (function dumdom$dom$rect(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44865 = arguments.length;
var i__5727__auto___44866 = (0);
while(true){
if((i__5727__auto___44866 < len__5726__auto___44865)){
args__5732__auto__.push((arguments[i__5727__auto___44866]));

var G__44867 = (i__5727__auto___44866 + (1));
i__5727__auto___44866 = G__44867;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.rect.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.rect.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"rect",args__42875__auto__);
}));

(dumdom.dom.rect.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.rect.cljs$lang$applyTo = (function (seq44077){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44077));
}));


dumdom.dom.stop = (function dumdom$dom$stop(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44871 = arguments.length;
var i__5727__auto___44872 = (0);
while(true){
if((i__5727__auto___44872 < len__5726__auto___44871)){
args__5732__auto__.push((arguments[i__5727__auto___44872]));

var G__44873 = (i__5727__auto___44872 + (1));
i__5727__auto___44872 = G__44873;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.stop.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.stop.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"stop",args__42875__auto__);
}));

(dumdom.dom.stop.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.stop.cljs$lang$applyTo = (function (seq44078){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44078));
}));


dumdom.dom.svg = (function dumdom$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44874 = arguments.length;
var i__5727__auto___44875 = (0);
while(true){
if((i__5727__auto___44875 < len__5726__auto___44874)){
args__5732__auto__.push((arguments[i__5727__auto___44875]));

var G__44877 = (i__5727__auto___44875 + (1));
i__5727__auto___44875 = G__44877;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.svg.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"svg",args__42875__auto__);
}));

(dumdom.dom.svg.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.svg.cljs$lang$applyTo = (function (seq44079){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44079));
}));


dumdom.dom.text = (function dumdom$dom$text(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44880 = arguments.length;
var i__5727__auto___44881 = (0);
while(true){
if((i__5727__auto___44881 < len__5726__auto___44880)){
args__5732__auto__.push((arguments[i__5727__auto___44881]));

var G__44882 = (i__5727__auto___44881 + (1));
i__5727__auto___44881 = G__44882;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.text.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.text.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"text",args__42875__auto__);
}));

(dumdom.dom.text.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.text.cljs$lang$applyTo = (function (seq44083){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44083));
}));


dumdom.dom.tspan = (function dumdom$dom$tspan(var_args){
var args__5732__auto__ = [];
var len__5726__auto___44884 = arguments.length;
var i__5727__auto___44885 = (0);
while(true){
if((i__5727__auto___44885 < len__5726__auto___44884)){
args__5732__auto__.push((arguments[i__5727__auto___44885]));

var G__44886 = (i__5727__auto___44885 + (1));
i__5727__auto___44885 = G__44886;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return dumdom.dom.tspan.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(dumdom.dom.tspan.cljs$core$IFn$_invoke$arity$variadic = (function (args__42875__auto__){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(dumdom.dom.el,"tspan",args__42875__auto__);
}));

(dumdom.dom.tspan.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(dumdom.dom.tspan.cljs$lang$applyTo = (function (seq44086){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq44086));
}));


dumdom.dom.defined_tags = cljs.core.PersistentHashMap.fromArrays([dumdom.dom.form,dumdom.dom.audio,dumdom.dom.input,dumdom.dom.menuitem,dumdom.dom.radialGradient,dumdom.dom.base,dumdom.dom.h1,dumdom.dom.embed,dumdom.dom.h3,dumdom.dom.body,dumdom.dom.keygen,dumdom.dom.progress,dumdom.dom.main,dumdom.dom.cite,dumdom.dom.rect,dumdom.dom.polyline,dumdom.dom.map,dumdom.dom.object,dumdom.dom.i,dumdom.dom.p,dumdom.dom.nav,dumdom.dom.ruby,dumdom.dom.a,dumdom.dom.menu,dumdom.dom.blockquote,dumdom.dom.img,dumdom.dom.text,dumdom.dom.span,dumdom.dom.track,dumdom.dom.data,dumdom.dom.u,dumdom.dom.dl,dumdom.dom.select,dumdom.dom.polygon,dumdom.dom.pattern,dumdom.dom.html,dumdom.dom.thead,dumdom.dom.path,dumdom.dom.del,dumdom.dom.fieldset,dumdom.dom.aside,dumdom.dom.figure,dumdom.dom.figcaption,dumdom.dom.mask,dumdom.dom.q,dumdom.dom.bdi,dumdom.dom.video,dumdom.dom.address,dumdom.dom.caption,dumdom.dom.dd,dumdom.dom.rp,dumdom.dom.hr,dumdom.dom.meta,dumdom.dom.tbody,dumdom.dom.table,dumdom.dom.pre,dumdom.dom.ul,dumdom.dom.sup,dumdom.dom.dfn,dumdom.dom.sub,dumdom.dom.mark,dumdom.dom.script,dumdom.dom.big,dumdom.dom.button,dumdom.dom.wbr,dumdom.dom.strong,dumdom.dom.li,dumdom.dom.dt,dumdom.dom.td,dumdom.dom.tr,dumdom.dom.circle,dumdom.dom.section,dumdom.dom.th,dumdom.dom.time,dumdom.dom.optgroup,dumdom.dom.iframe,dumdom.dom.legend,dumdom.dom.em,dumdom.dom.kbd,dumdom.dom.article,dumdom.dom.clipPath,dumdom.dom.abbr,dumdom.dom.source,dumdom.dom.output,dumdom.dom.header,dumdom.dom.datalist,dumdom.dom.tfoot,dumdom.dom.s,dumdom.dom.ins,dumdom.dom.footer,dumdom.dom.title,dumdom.dom.h5,dumdom.dom.canvas,dumdom.dom.param,dumdom.dom.div,dumdom.dom.option,dumdom.dom.summary,dumdom.dom.samp,dumdom.dom.small,dumdom.dom.style,dumdom.dom.textarea,dumdom.dom.h4,dumdom.dom.head,dumdom.dom.g,dumdom.dom.stop,dumdom.dom.var$,dumdom.dom.tspan,dumdom.dom.ol,dumdom.dom.details,dumdom.dom.line,dumdom.dom.col,dumdom.dom.label,dumdom.dom.rt,dumdom.dom.h6,dumdom.dom.link,dumdom.dom.defs,dumdom.dom.colgroup,dumdom.dom.meter,dumdom.dom.bdo,dumdom.dom.b,dumdom.dom.svg,dumdom.dom.ellipse,dumdom.dom.code,dumdom.dom.linearGradient,dumdom.dom.noscript,dumdom.dom.h2,dumdom.dom.area,dumdom.dom.br,dumdom.dom.image],[dumdom.dom.form,dumdom.dom.audio,dumdom.dom.input,dumdom.dom.menuitem,dumdom.dom.radialGradient,dumdom.dom.base,dumdom.dom.h1,dumdom.dom.embed,dumdom.dom.h3,dumdom.dom.body,dumdom.dom.keygen,dumdom.dom.progress,dumdom.dom.main,dumdom.dom.cite,dumdom.dom.rect,dumdom.dom.polyline,dumdom.dom.map,dumdom.dom.object,dumdom.dom.i,dumdom.dom.p,dumdom.dom.nav,dumdom.dom.ruby,dumdom.dom.a,dumdom.dom.menu,dumdom.dom.blockquote,dumdom.dom.img,dumdom.dom.text,dumdom.dom.span,dumdom.dom.track,dumdom.dom.data,dumdom.dom.u,dumdom.dom.dl,dumdom.dom.select,dumdom.dom.polygon,dumdom.dom.pattern,dumdom.dom.html,dumdom.dom.thead,dumdom.dom.path,dumdom.dom.del,dumdom.dom.fieldset,dumdom.dom.aside,dumdom.dom.figure,dumdom.dom.figcaption,dumdom.dom.mask,dumdom.dom.q,dumdom.dom.bdi,dumdom.dom.video,dumdom.dom.address,dumdom.dom.caption,dumdom.dom.dd,dumdom.dom.rp,dumdom.dom.hr,dumdom.dom.meta,dumdom.dom.tbody,dumdom.dom.table,dumdom.dom.pre,dumdom.dom.ul,dumdom.dom.sup,dumdom.dom.dfn,dumdom.dom.sub,dumdom.dom.mark,dumdom.dom.script,dumdom.dom.big,dumdom.dom.button,dumdom.dom.wbr,dumdom.dom.strong,dumdom.dom.li,dumdom.dom.dt,dumdom.dom.td,dumdom.dom.tr,dumdom.dom.circle,dumdom.dom.section,dumdom.dom.th,dumdom.dom.time,dumdom.dom.optgroup,dumdom.dom.iframe,dumdom.dom.legend,dumdom.dom.em,dumdom.dom.kbd,dumdom.dom.article,dumdom.dom.clipPath,dumdom.dom.abbr,dumdom.dom.source,dumdom.dom.output,dumdom.dom.header,dumdom.dom.datalist,dumdom.dom.tfoot,dumdom.dom.s,dumdom.dom.ins,dumdom.dom.footer,dumdom.dom.title,dumdom.dom.h5,dumdom.dom.canvas,dumdom.dom.param,dumdom.dom.div,dumdom.dom.option,dumdom.dom.summary,dumdom.dom.samp,dumdom.dom.small,dumdom.dom.style,dumdom.dom.textarea,dumdom.dom.h4,dumdom.dom.head,dumdom.dom.g,dumdom.dom.stop,dumdom.dom.var$,dumdom.dom.tspan,dumdom.dom.ol,dumdom.dom.details,dumdom.dom.line,dumdom.dom.col,dumdom.dom.label,dumdom.dom.rt,dumdom.dom.h6,dumdom.dom.link,dumdom.dom.defs,dumdom.dom.colgroup,dumdom.dom.meter,dumdom.dom.bdo,dumdom.dom.b,dumdom.dom.svg,dumdom.dom.ellipse,dumdom.dom.code,dumdom.dom.linearGradient,dumdom.dom.noscript,dumdom.dom.h2,dumdom.dom.area,dumdom.dom.br,dumdom.dom.image]);

//# sourceMappingURL=dumdom.dom.js.map
