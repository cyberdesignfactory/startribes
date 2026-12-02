goog.provide('portfolio.ui.components.markdown');
portfolio.ui.components.markdown.langs = new cljs.core.PersistentArrayMap(null, 2, ["clj","clojure","cljs","clojure"], null);
portfolio.ui.components.markdown.autolink = (function portfolio$ui$components$markdown$autolink(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",(function (){var iter__5480__auto__ = (function portfolio$ui$components$markdown$autolink_$_iter__45384(s__45385){
return (new cljs.core.LazySeq(null,(function (){
var s__45385__$1 = s__45385;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__45385__$1);
if(temp__5823__auto__){
var s__45385__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__45385__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__45385__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__45387 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__45386 = (0);
while(true){
if((i__45386 < size__5479__auto__)){
var w = cljs.core._nth(c__5478__auto__,i__45386);
cljs.core.chunk_append(b__45387,(cljs.core.truth_(cljs.core.re_find(/^https?:\/\/[^\s]+$/,w))?["[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),"](",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),")"].join(''):w));

var G__45518 = (i__45386 + (1));
i__45386 = G__45518;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__45387),portfolio$ui$components$markdown$autolink_$_iter__45384(cljs.core.chunk_rest(s__45385__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__45387),null);
}
} else {
var w = cljs.core.first(s__45385__$2);
return cljs.core.cons((cljs.core.truth_(cljs.core.re_find(/^https?:\/\/[^\s]+$/,w))?["[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),"](",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),")"].join(''):w),portfolio$ui$components$markdown$autolink_$_iter__45384(cljs.core.rest(s__45385__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/ /));
})());
});
portfolio.ui.components.markdown.space_lists = (function portfolio$ui$components$markdown$space_lists(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__45447_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",p1__45447_SHARP_);
}),cljs.core.partition_by.cljs$core$IFn$_invoke$arity$2((function (p1__45446_SHARP_){
return cljs.core.boolean$(cljs.core.re_find(/^(-|\d+\.) /,p1__45446_SHARP_));
}),clojure.string.split_lines(s))));
});
/**
 * Removes line breaks in brackets, which causes markdown-clj to not recognize
 *   them as links.
 */
portfolio.ui.components.markdown.unbreak_links = (function portfolio$ui$components$markdown$unbreak_links(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function portfolio$ui$components$markdown$unbreak_links_$_iter__45452(s__45453){
return (new cljs.core.LazySeq(null,(function (){
var s__45453__$1 = s__45453;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__45453__$1);
if(temp__5823__auto__){
var s__45453__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__45453__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__45453__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__45455 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__45454 = (0);
while(true){
if((i__45454 < size__5479__auto__)){
var vec__45467 = cljs.core._nth(c__5478__auto__,i__45454);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45467,(0),null);
var link = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45467,(1),null);
cljs.core.chunk_append(b__45455,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),(function (){var G__45474 = link;
if((G__45474 == null)){
return null;
} else {
return clojure.string.replace(G__45474,/\n/," ");
}
})()].join(''));

var G__45528 = (i__45454 + (1));
i__45454 = G__45528;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__45455),portfolio$ui$components$markdown$unbreak_links_$_iter__45452(cljs.core.chunk_rest(s__45453__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__45455),null);
}
} else {
var vec__45475 = cljs.core.first(s__45453__$2);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45475,(0),null);
var link = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45475,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),(function (){var G__45479 = link;
if((G__45479 == null)){
return null;
} else {
return clojure.string.replace(G__45479,/\n/," ");
}
})()].join(''),portfolio$ui$components$markdown$unbreak_links_$_iter__45452(cljs.core.rest(s__45453__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(cljs.core.partition_all.cljs$core$IFn$_invoke$arity$2((2),clojure.string.split.cljs$core$IFn$_invoke$arity$2(s,/(\[[^\]]+\]\([^\)]+\))/)));
})());
});
portfolio.ui.components.markdown.render_markdown = (function portfolio$ui$components$markdown$render_markdown(s){
return markdown.core.md__GT_html(portfolio.ui.components.markdown.unbreak_links(portfolio.ui.components.markdown.autolink(portfolio.ui.components.markdown.space_lists(s))));
});
/**
 * 
 */
portfolio.ui.components.markdown.Markdown = (function (){var G__45483 = (function (p__45485){
var map__45487 = p__45485;
var map__45487__$1 = cljs.core.__destructure_map(map__45487);
var markdown__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45487__$1,new cljs.core.Keyword(null,"markdown","markdown",1227225089));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.md","div.md",1540365753),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dangerouslySetInnerHTML","dangerouslySetInnerHTML",-554971138),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"__html","__html",674048345),portfolio.ui.components.markdown.render_markdown(markdown__$1)], null)], null)], null);
});
var G__45484 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.markdown/Markdown",new cljs.core.Keyword(null,"on-render","on-render",2096729391),(function (el,props){
var seq__45488 = cljs.core.seq(el.querySelectorAll("pre"));
var chunk__45489 = null;
var count__45490 = (0);
var i__45491 = (0);
while(true){
if((i__45491 < count__45490)){
var pre = chunk__45489.cljs$core$IIndexed$_nth$arity$2(null, i__45491);
var code_45543 = pre.firstElementChild;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CODE",code_45543.tagName)){
(pre.className = ["language-",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = (function (){var G__45506 = code_45543.className;
return (portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1(G__45506) : portfolio.ui.components.markdown.langs.call(null, G__45506));
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return code_45543.className;
}
})())].join(''));

if(cljs.core.truth_(window.Prism)){
Prism.highlightElement(pre);
} else {
}
} else {
}


var G__45544 = seq__45488;
var G__45545 = chunk__45489;
var G__45546 = count__45490;
var G__45547 = (i__45491 + (1));
seq__45488 = G__45544;
chunk__45489 = G__45545;
count__45490 = G__45546;
i__45491 = G__45547;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__45488);
if(temp__5823__auto__){
var seq__45488__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__45488__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__45488__$1);
var G__45548 = cljs.core.chunk_rest(seq__45488__$1);
var G__45549 = c__5525__auto__;
var G__45550 = cljs.core.count(c__5525__auto__);
var G__45551 = (0);
seq__45488 = G__45548;
chunk__45489 = G__45549;
count__45490 = G__45550;
i__45491 = G__45551;
continue;
} else {
var pre = cljs.core.first(seq__45488__$1);
var code_45552 = pre.firstElementChild;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CODE",code_45552.tagName)){
(pre.className = ["language-",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = (function (){var G__45514 = code_45552.className;
return (portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1(G__45514) : portfolio.ui.components.markdown.langs.call(null, G__45514));
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return code_45552.className;
}
})())].join(''));

if(cljs.core.truth_(window.Prism)){
Prism.highlightElement(pre);
} else {
}
} else {
}


var G__45553 = cljs.core.next(seq__45488__$1);
var G__45554 = null;
var G__45555 = (0);
var G__45556 = (0);
seq__45488 = G__45553;
chunk__45489 = G__45554;
count__45490 = G__45555;
i__45491 = G__45556;
continue;
}
} else {
return null;
}
}
break;
}
})], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__45483,G__45484) : dumdom.core.component.call(null, G__45483,G__45484));
})();

//# sourceMappingURL=portfolio.ui.components.markdown.js.map
