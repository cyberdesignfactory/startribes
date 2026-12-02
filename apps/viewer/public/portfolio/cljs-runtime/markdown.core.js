goog.provide('markdown.core');
markdown.core.init_transformer = (function markdown$core$init_transformer(p__45266){
var map__45268 = p__45266;
var map__45268__$1 = cljs.core.__destructure_map(map__45268);
var replacement_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45268__$1,new cljs.core.Keyword(null,"replacement-transformers","replacement-transformers",-2028552897));
var custom_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45268__$1,new cljs.core.Keyword(null,"custom-transformers","custom-transformers",1440601790));
var inhibit_separator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45268__$1,new cljs.core.Keyword(null,"inhibit-separator","inhibit-separator",1268116222));
return (function (html,line,next_line,state){
var _STAR_inhibit_separator_STAR__orig_val__45270 = markdown.common._STAR_inhibit_separator_STAR_;
var _STAR_inhibit_separator_STAR__temp_val__45271 = inhibit_separator;
(markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__temp_val__45271);

try{var vec__45273 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__45276,transformer){
var vec__45277 = p__45276;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45277,(0),null);
var state__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45277,(1),null);
var G__45280 = text;
var G__45281 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state__$1,new cljs.core.Keyword(null,"next-line","next-line",-1187000287),next_line);
return (transformer.cljs$core$IFn$_invoke$arity$2 ? transformer.cljs$core$IFn$_invoke$arity$2(G__45280,G__45281) : transformer.call(null, G__45280,G__45281));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [line,state], null),(function (){var or__5002__auto__ = replacement_transformers;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(markdown.transformers.transformer_vector,custom_transformers);
}
})());
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45273,(0),null);
var new_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45273,(1),null);
html.append(text);

return new_state;
}finally {(markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__orig_val__45270);
}});
});
/**
 * Removed from cljs.core 0.0-1885, Ref. http://goo.gl/su7Xkj
 */
markdown.core.format = (function markdown$core$format(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45373 = arguments.length;
var i__5727__auto___45374 = (0);
while(true){
if((i__5727__auto___45374 < len__5726__auto___45373)){
args__5732__auto__.push((arguments[i__5727__auto___45374]));

var G__45379 = (i__5727__auto___45374 + (1));
i__5727__auto___45374 = G__45379;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return markdown.core.format.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(markdown.core.format.cljs$core$IFn$_invoke$arity$variadic = (function (fmt,args){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(goog.string.format,fmt,args);
}));

(markdown.core.format.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(markdown.core.format.cljs$lang$applyTo = (function (seq45282){
var G__45283 = cljs.core.first(seq45282);
var seq45282__$1 = cljs.core.next(seq45282);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45283,seq45282__$1);
}));

markdown.core.parse_references = (function markdown$core$parse_references(lines){
var references = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var seq__45286_45380 = cljs.core.seq(lines);
var chunk__45287_45381 = null;
var count__45288_45382 = (0);
var i__45289_45383 = (0);
while(true){
if((i__45289_45383 < count__45288_45382)){
var line_45388 = chunk__45287_45381.cljs$core$IIndexed$_nth$arity$2(null, i__45289_45383);
markdown.links.parse_reference_link(line_45388,references);


var G__45389 = seq__45286_45380;
var G__45390 = chunk__45287_45381;
var G__45391 = count__45288_45382;
var G__45392 = (i__45289_45383 + (1));
seq__45286_45380 = G__45389;
chunk__45287_45381 = G__45390;
count__45288_45382 = G__45391;
i__45289_45383 = G__45392;
continue;
} else {
var temp__5823__auto___45393 = cljs.core.seq(seq__45286_45380);
if(temp__5823__auto___45393){
var seq__45286_45394__$1 = temp__5823__auto___45393;
if(cljs.core.chunked_seq_QMARK_(seq__45286_45394__$1)){
var c__5525__auto___45395 = cljs.core.chunk_first(seq__45286_45394__$1);
var G__45396 = cljs.core.chunk_rest(seq__45286_45394__$1);
var G__45397 = c__5525__auto___45395;
var G__45398 = cljs.core.count(c__5525__auto___45395);
var G__45399 = (0);
seq__45286_45380 = G__45396;
chunk__45287_45381 = G__45397;
count__45288_45382 = G__45398;
i__45289_45383 = G__45399;
continue;
} else {
var line_45400 = cljs.core.first(seq__45286_45394__$1);
markdown.links.parse_reference_link(line_45400,references);


var G__45401 = cljs.core.next(seq__45286_45394__$1);
var G__45402 = null;
var G__45403 = (0);
var G__45404 = (0);
seq__45286_45380 = G__45401;
chunk__45287_45381 = G__45402;
count__45288_45382 = G__45403;
i__45289_45383 = G__45404;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(references);
});
markdown.core.parse_footnotes = (function markdown$core$parse_footnotes(lines){
var footnotes = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"next-fn-id","next-fn-id",738579636),(1),new cljs.core.Keyword(null,"processed","processed",800622264),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"unprocessed","unprocessed",766771972),cljs.core.PersistentArrayMap.EMPTY], null));
var seq__45295_45405 = cljs.core.seq(lines);
var chunk__45296_45406 = null;
var count__45297_45407 = (0);
var i__45298_45408 = (0);
while(true){
if((i__45298_45408 < count__45297_45407)){
var line_45410 = chunk__45296_45406.cljs$core$IIndexed$_nth$arity$2(null, i__45298_45408);
markdown.links.parse_footnote_link(line_45410,footnotes);


var G__45411 = seq__45295_45405;
var G__45412 = chunk__45296_45406;
var G__45413 = count__45297_45407;
var G__45414 = (i__45298_45408 + (1));
seq__45295_45405 = G__45411;
chunk__45296_45406 = G__45412;
count__45297_45407 = G__45413;
i__45298_45408 = G__45414;
continue;
} else {
var temp__5823__auto___45415 = cljs.core.seq(seq__45295_45405);
if(temp__5823__auto___45415){
var seq__45295_45416__$1 = temp__5823__auto___45415;
if(cljs.core.chunked_seq_QMARK_(seq__45295_45416__$1)){
var c__5525__auto___45417 = cljs.core.chunk_first(seq__45295_45416__$1);
var G__45418 = cljs.core.chunk_rest(seq__45295_45416__$1);
var G__45419 = c__5525__auto___45417;
var G__45420 = cljs.core.count(c__5525__auto___45417);
var G__45421 = (0);
seq__45295_45405 = G__45418;
chunk__45296_45406 = G__45419;
count__45297_45407 = G__45420;
i__45298_45408 = G__45421;
continue;
} else {
var line_45422 = cljs.core.first(seq__45295_45416__$1);
markdown.links.parse_footnote_link(line_45422,footnotes);


var G__45423 = cljs.core.next(seq__45295_45416__$1);
var G__45424 = null;
var G__45425 = (0);
var G__45426 = (0);
seq__45295_45405 = G__45423;
chunk__45296_45406 = G__45424;
count__45297_45407 = G__45425;
i__45298_45408 = G__45426;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(footnotes);
});
markdown.core.parse_metadata = (function markdown$core$parse_metadata(lines){
var vec__45310 = markdown.transformers.parse_metadata_headers(lines);
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45310,(0),null);
var num_lines = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45310,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [metadata,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(num_lines,lines)], null);
});
/**
 * processes input text line by line and outputs an HTML string
 */
markdown.core.md_to_html_string_STAR_ = (function markdown$core$md_to_html_string_STAR_(text,params){
var _STAR_substring_STAR__orig_val__45313 = markdown.common._STAR_substring_STAR_;
var _STAR_formatter_STAR__orig_val__45314 = markdown.transformers._STAR_formatter_STAR_;
var _STAR_substring_STAR__temp_val__45315 = (function (s,n){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(n,s));
});
var _STAR_formatter_STAR__temp_val__45316 = markdown.core.format;
(markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__temp_val__45315);

(markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__temp_val__45316);

try{var params__$1 = (cljs.core.truth_(params)?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc,cljs.core.PersistentArrayMap.EMPTY),params):null);
var lines = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),"\n"].join('').split("\n");
var html = (new goog.string.StringBuffer(""));
var references = (cljs.core.truth_(new cljs.core.Keyword(null,"reference-links?","reference-links?",-2003778981).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_references(lines):null);
var footnotes = (cljs.core.truth_(new cljs.core.Keyword(null,"footnotes?","footnotes?",-1590157845).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_footnotes(lines):null);
var vec__45317 = (cljs.core.truth_(new cljs.core.Keyword(null,"parse-meta?","parse-meta?",-1938948742).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_metadata(lines):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,lines], null));
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45317,(0),null);
var lines__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45317,(1),null);
var transformer = markdown.core.init_transformer(params__$1);
var G__45326_45429 = lines__$1;
var vec__45327_45430 = G__45326_45429;
var seq__45328_45431 = cljs.core.seq(vec__45327_45430);
var first__45329_45432 = cljs.core.first(seq__45328_45431);
var seq__45328_45433__$1 = cljs.core.next(seq__45328_45431);
var line_45434 = first__45329_45432;
var more_45435 = seq__45328_45433__$1;
var state_45436 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"clojurescript","clojurescript",-299769403),true,new cljs.core.Keyword(null,"references","references",882562509),references,new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205),footnotes,new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true], null),params__$1], 0));
var G__45326_45437__$1 = G__45326_45429;
var state_45438__$1 = state_45436;
while(true){
var vec__45333_45439 = G__45326_45437__$1;
var seq__45334_45440 = cljs.core.seq(vec__45333_45439);
var first__45335_45441 = cljs.core.first(seq__45334_45440);
var seq__45334_45442__$1 = cljs.core.next(seq__45334_45440);
var line_45443__$1 = first__45335_45441;
var more_45444__$1 = seq__45334_45442__$1;
var state_45445__$2 = state_45438__$1;
var line_45448__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749).cljs$core$IFn$_invoke$arity$1(state_45445__$2))?"":line_45443__$1);
var state_45449__$3 = (cljs.core.truth_(new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_45445__$2))?transformer(html,new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_45445__$2),new cljs.core.Keyword(null,"next-line","next-line",-1187000287).cljs$core$IFn$_invoke$arity$1(state_45445__$2),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(state_45445__$2,new cljs.core.Keyword(null,"buf","buf",-213913340),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"lists","lists",-884730684),new cljs.core.Keyword(null,"next-line","next-line",-1187000287)], 0)),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true)):state_45445__$2);
if(cljs.core.truth_(cljs.core.not_empty(more_45444__$1))){
var G__45450 = more_45444__$1;
var G__45451 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(transformer(html,line_45448__$2,cljs.core.first(more_45444__$1),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(state_45449__$3,new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749))),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),cljs.core.empty_QMARK_(line_45448__$2.trim()));
G__45326_45437__$1 = G__45450;
state_45438__$1 = G__45451;
continue;
} else {
transformer(html.append(markdown.transformers.footer(new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205).cljs$core$IFn$_invoke$arity$1(state_45449__$3))),line_45448__$2,"",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state_45449__$3,new cljs.core.Keyword(null,"eof","eof",-489063237),true));
}
break;
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"metadata","metadata",1799301597),metadata,new cljs.core.Keyword(null,"html","html",-998796897),html.toString()], null);
}finally {(markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__orig_val__45314);

(markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__orig_val__45313);
}});
markdown.core.md__GT_html = (function markdown$core$md__GT_html(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45457 = arguments.length;
var i__5727__auto___45458 = (0);
while(true){
if((i__5727__auto___45458 < len__5726__auto___45457)){
args__5732__auto__.push((arguments[i__5727__auto___45458]));

var G__45459 = (i__5727__auto___45458 + (1));
i__5727__auto___45458 = G__45459;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return markdown.core.md__GT_html.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(markdown.core.md__GT_html.cljs$core$IFn$_invoke$arity$variadic = (function (text,params){
return new cljs.core.Keyword(null,"html","html",-998796897).cljs$core$IFn$_invoke$arity$1(markdown.core.md_to_html_string_STAR_(text,params));
}));

(markdown.core.md__GT_html.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(markdown.core.md__GT_html.cljs$lang$applyTo = (function (seq45339){
var G__45340 = cljs.core.first(seq45339);
var seq45339__$1 = cljs.core.next(seq45339);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45340,seq45339__$1);
}));

markdown.core.md__GT_html_with_meta = (function markdown$core$md__GT_html_with_meta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45460 = arguments.length;
var i__5727__auto___45461 = (0);
while(true){
if((i__5727__auto___45461 < len__5726__auto___45460)){
args__5732__auto__.push((arguments[i__5727__auto___45461]));

var G__45462 = (i__5727__auto___45461 + (1));
i__5727__auto___45461 = G__45462;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return markdown.core.md__GT_html_with_meta.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(markdown.core.md__GT_html_with_meta.cljs$core$IFn$_invoke$arity$variadic = (function (text,params){
return markdown.core.md_to_html_string_STAR_(text,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"parse-meta?","parse-meta?",-1938948742),true], null),params));
}));

(markdown.core.md__GT_html_with_meta.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(markdown.core.md__GT_html_with_meta.cljs$lang$applyTo = (function (seq45345){
var G__45346 = cljs.core.first(seq45345);
var seq45345__$1 = cljs.core.next(seq45345);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45346,seq45345__$1);
}));

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtml = (function markdown$core$mdToHtml(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45463 = arguments.length;
var i__5727__auto___45464 = (0);
while(true){
if((i__5727__auto___45464 < len__5726__auto___45463)){
args__5732__auto__.push((arguments[i__5727__auto___45464]));

var G__45466 = (i__5727__auto___45464 + (1));
i__5727__auto___45464 = G__45466;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return markdown.core.mdToHtml.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});
goog.exportSymbol('markdown.core.mdToHtml', markdown.core.mdToHtml);

(markdown.core.mdToHtml.cljs$core$IFn$_invoke$arity$variadic = (function (params){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(markdown.core.md__GT_html,params);
}));

(markdown.core.mdToHtml.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(markdown.core.mdToHtml.cljs$lang$applyTo = (function (seq45349){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45349));
}));

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtmlWithMeta = (function markdown$core$mdToHtmlWithMeta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___45470 = arguments.length;
var i__5727__auto___45471 = (0);
while(true){
if((i__5727__auto___45471 < len__5726__auto___45470)){
args__5732__auto__.push((arguments[i__5727__auto___45471]));

var G__45472 = (i__5727__auto___45471 + (1));
i__5727__auto___45471 = G__45472;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return markdown.core.mdToHtmlWithMeta.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});
goog.exportSymbol('markdown.core.mdToHtmlWithMeta', markdown.core.mdToHtmlWithMeta);

(markdown.core.mdToHtmlWithMeta.cljs$core$IFn$_invoke$arity$variadic = (function (params){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(markdown.core.md__GT_html_with_meta,params);
}));

(markdown.core.mdToHtmlWithMeta.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(markdown.core.mdToHtmlWithMeta.cljs$lang$applyTo = (function (seq45359){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq45359));
}));


//# sourceMappingURL=markdown.core.js.map
