goog.provide('portfolio.ui.components.markdown');
portfolio.ui.components.markdown.langs = new cljs.core.PersistentArrayMap(null, 2, ["clj","clojure","cljs","clojure"], null);
portfolio.ui.components.markdown.autolink = (function portfolio$ui$components$markdown$autolink(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",(function (){var iter__5480__auto__ = (function portfolio$ui$components$markdown$autolink_$_iter__46022(s__46023){
return (new cljs.core.LazySeq(null,(function (){
var s__46023__$1 = s__46023;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46023__$1);
if(temp__5823__auto__){
var s__46023__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46023__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46023__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46025 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46024 = (0);
while(true){
if((i__46024 < size__5479__auto__)){
var w = cljs.core._nth(c__5478__auto__,i__46024);
cljs.core.chunk_append(b__46025,(cljs.core.truth_(cljs.core.re_find(/^https?:\/\/[^\s]+$/,w))?["[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),"](",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),")"].join(''):w));

var G__46143 = (i__46024 + (1));
i__46024 = G__46143;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46025),portfolio$ui$components$markdown$autolink_$_iter__46022(cljs.core.chunk_rest(s__46023__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46025),null);
}
} else {
var w = cljs.core.first(s__46023__$2);
return cljs.core.cons((cljs.core.truth_(cljs.core.re_find(/^https?:\/\/[^\s]+$/,w))?["[",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),"](",cljs.core.str.cljs$core$IFn$_invoke$arity$1(w),")"].join(''):w),portfolio$ui$components$markdown$autolink_$_iter__46022(cljs.core.rest(s__46023__$2)));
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
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46028_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",p1__46028_SHARP_);
}),cljs.core.partition_by.cljs$core$IFn$_invoke$arity$2((function (p1__46027_SHARP_){
return cljs.core.boolean$(cljs.core.re_find(/^(-|\d+\.) /,p1__46027_SHARP_));
}),clojure.string.split_lines(s))));
});
/**
 * Removes line breaks in brackets, which causes markdown-clj to not recognize
 *   them as links.
 */
portfolio.ui.components.markdown.unbreak_links = (function portfolio$ui$components$markdown$unbreak_links(s){
return clojure.string.join.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function portfolio$ui$components$markdown$unbreak_links_$_iter__46035(s__46036){
return (new cljs.core.LazySeq(null,(function (){
var s__46036__$1 = s__46036;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__46036__$1);
if(temp__5823__auto__){
var s__46036__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__46036__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__46036__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__46038 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__46037 = (0);
while(true){
if((i__46037 < size__5479__auto__)){
var vec__46049 = cljs.core._nth(c__5478__auto__,i__46037);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46049,(0),null);
var link = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46049,(1),null);
cljs.core.chunk_append(b__46038,[cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),(function (){var G__46059 = link;
if((G__46059 == null)){
return null;
} else {
return clojure.string.replace(G__46059,/\n/," ");
}
})()].join(''));

var G__46163 = (i__46037 + (1));
i__46037 = G__46163;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__46038),portfolio$ui$components$markdown$unbreak_links_$_iter__46035(cljs.core.chunk_rest(s__46036__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__46038),null);
}
} else {
var vec__46065 = cljs.core.first(s__46036__$2);
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46065,(0),null);
var link = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46065,(1),null);
return cljs.core.cons([cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),(function (){var G__46069 = link;
if((G__46069 == null)){
return null;
} else {
return clojure.string.replace(G__46069,/\n/," ");
}
})()].join(''),portfolio$ui$components$markdown$unbreak_links_$_iter__46035(cljs.core.rest(s__46036__$2)));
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
portfolio.ui.components.markdown.Markdown = (function (){var G__46087 = (function (p__46093){
var map__46094 = p__46093;
var map__46094__$1 = cljs.core.__destructure_map(map__46094);
var markdown__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46094__$1,new cljs.core.Keyword(null,"markdown","markdown",1227225089));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.md","div.md",1540365753),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dangerouslySetInnerHTML","dangerouslySetInnerHTML",-554971138),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"__html","__html",674048345),portfolio.ui.components.markdown.render_markdown(markdown__$1)], null)], null)], null);
});
var G__46088 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),"portfolio.ui.components.markdown/Markdown",new cljs.core.Keyword(null,"on-render","on-render",2096729391),(function (el,props){
var seq__46095 = cljs.core.seq(el.querySelectorAll("pre"));
var chunk__46096 = null;
var count__46097 = (0);
var i__46098 = (0);
while(true){
if((i__46098 < count__46097)){
var pre = chunk__46096.cljs$core$IIndexed$_nth$arity$2(null, i__46098);
var code_46170 = pre.firstElementChild;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CODE",code_46170.tagName)){
(pre.className = ["language-",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = (function (){var G__46113 = code_46170.className;
return (portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1(G__46113) : portfolio.ui.components.markdown.langs.call(null, G__46113));
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return code_46170.className;
}
})())].join(''));

if(cljs.core.truth_(window.Prism)){
Prism.highlightElement(pre);
} else {
}
} else {
}


var G__46173 = seq__46095;
var G__46174 = chunk__46096;
var G__46175 = count__46097;
var G__46176 = (i__46098 + (1));
seq__46095 = G__46173;
chunk__46096 = G__46174;
count__46097 = G__46175;
i__46098 = G__46176;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__46095);
if(temp__5823__auto__){
var seq__46095__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46095__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__46095__$1);
var G__46177 = cljs.core.chunk_rest(seq__46095__$1);
var G__46178 = c__5525__auto__;
var G__46179 = cljs.core.count(c__5525__auto__);
var G__46180 = (0);
seq__46095 = G__46177;
chunk__46096 = G__46178;
count__46097 = G__46179;
i__46098 = G__46180;
continue;
} else {
var pre = cljs.core.first(seq__46095__$1);
var code_46181 = pre.firstElementChild;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CODE",code_46181.tagName)){
(pre.className = ["language-",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = (function (){var G__46135 = code_46181.className;
return (portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1 ? portfolio.ui.components.markdown.langs.cljs$core$IFn$_invoke$arity$1(G__46135) : portfolio.ui.components.markdown.langs.call(null, G__46135));
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return code_46181.className;
}
})())].join(''));

if(cljs.core.truth_(window.Prism)){
Prism.highlightElement(pre);
} else {
}
} else {
}


var G__46182 = cljs.core.next(seq__46095__$1);
var G__46183 = null;
var G__46184 = (0);
var G__46185 = (0);
seq__46095 = G__46182;
chunk__46096 = G__46183;
count__46097 = G__46184;
i__46098 = G__46185;
continue;
}
} else {
return null;
}
}
break;
}
})], null);
return (dumdom.core.component.cljs$core$IFn$_invoke$arity$2 ? dumdom.core.component.cljs$core$IFn$_invoke$arity$2(G__46087,G__46088) : dumdom.core.component.call(null, G__46087,G__46088));
})();

//# sourceMappingURL=portfolio.ui.components.markdown.js.map
