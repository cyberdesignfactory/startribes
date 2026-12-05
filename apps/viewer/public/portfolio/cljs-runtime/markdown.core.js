goog.provide('markdown.core');
markdown.core.init_transformer = (function markdown$core$init_transformer(p__45896){
var map__45897 = p__45896;
var map__45897__$1 = cljs.core.__destructure_map(map__45897);
var replacement_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45897__$1,new cljs.core.Keyword(null,"replacement-transformers","replacement-transformers",-2028552897));
var custom_transformers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45897__$1,new cljs.core.Keyword(null,"custom-transformers","custom-transformers",1440601790));
var inhibit_separator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45897__$1,new cljs.core.Keyword(null,"inhibit-separator","inhibit-separator",1268116222));
return (function (html,line,next_line,state){
var _STAR_inhibit_separator_STAR__orig_val__45898 = markdown.common._STAR_inhibit_separator_STAR_;
var _STAR_inhibit_separator_STAR__temp_val__45899 = inhibit_separator;
(markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__temp_val__45899);

try{var vec__45900 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__45906,transformer){
var vec__45907 = p__45906;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45907,(0),null);
var state__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45907,(1),null);
var G__45910 = text;
var G__45911 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state__$1,new cljs.core.Keyword(null,"next-line","next-line",-1187000287),next_line);
return (transformer.cljs$core$IFn$_invoke$arity$2 ? transformer.cljs$core$IFn$_invoke$arity$2(G__45910,G__45911) : transformer.call(null, G__45910,G__45911));
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [line,state], null),(function (){var or__5002__auto__ = replacement_transformers;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(markdown.transformers.transformer_vector,custom_transformers);
}
})());
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45900,(0),null);
var new_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45900,(1),null);
html.append(text);

return new_state;
}finally {(markdown.common._STAR_inhibit_separator_STAR_ = _STAR_inhibit_separator_STAR__orig_val__45898);
}});
});
/**
 * Removed from cljs.core 0.0-1885, Ref. http://goo.gl/su7Xkj
 */
markdown.core.format = (function markdown$core$format(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46026 = arguments.length;
var i__5727__auto___46029 = (0);
while(true){
if((i__5727__auto___46029 < len__5726__auto___46026)){
args__5732__auto__.push((arguments[i__5727__auto___46029]));

var G__46030 = (i__5727__auto___46029 + (1));
i__5727__auto___46029 = G__46030;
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
(markdown.core.format.cljs$lang$applyTo = (function (seq45914){
var G__45915 = cljs.core.first(seq45914);
var seq45914__$1 = cljs.core.next(seq45914);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45915,seq45914__$1);
}));

markdown.core.parse_references = (function markdown$core$parse_references(lines){
var references = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var seq__45923_46039 = cljs.core.seq(lines);
var chunk__45924_46040 = null;
var count__45925_46041 = (0);
var i__45926_46042 = (0);
while(true){
if((i__45926_46042 < count__45925_46041)){
var line_46043 = chunk__45924_46040.cljs$core$IIndexed$_nth$arity$2(null, i__45926_46042);
markdown.links.parse_reference_link(line_46043,references);


var G__46044 = seq__45923_46039;
var G__46045 = chunk__45924_46040;
var G__46046 = count__45925_46041;
var G__46047 = (i__45926_46042 + (1));
seq__45923_46039 = G__46044;
chunk__45924_46040 = G__46045;
count__45925_46041 = G__46046;
i__45926_46042 = G__46047;
continue;
} else {
var temp__5823__auto___46048 = cljs.core.seq(seq__45923_46039);
if(temp__5823__auto___46048){
var seq__45923_46052__$1 = temp__5823__auto___46048;
if(cljs.core.chunked_seq_QMARK_(seq__45923_46052__$1)){
var c__5525__auto___46054 = cljs.core.chunk_first(seq__45923_46052__$1);
var G__46055 = cljs.core.chunk_rest(seq__45923_46052__$1);
var G__46056 = c__5525__auto___46054;
var G__46057 = cljs.core.count(c__5525__auto___46054);
var G__46058 = (0);
seq__45923_46039 = G__46055;
chunk__45924_46040 = G__46056;
count__45925_46041 = G__46057;
i__45926_46042 = G__46058;
continue;
} else {
var line_46060 = cljs.core.first(seq__45923_46052__$1);
markdown.links.parse_reference_link(line_46060,references);


var G__46061 = cljs.core.next(seq__45923_46052__$1);
var G__46062 = null;
var G__46063 = (0);
var G__46064 = (0);
seq__45923_46039 = G__46061;
chunk__45924_46040 = G__46062;
count__45925_46041 = G__46063;
i__45926_46042 = G__46064;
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
var seq__45936_46070 = cljs.core.seq(lines);
var chunk__45937_46071 = null;
var count__45938_46072 = (0);
var i__45939_46073 = (0);
while(true){
if((i__45939_46073 < count__45938_46072)){
var line_46074 = chunk__45937_46071.cljs$core$IIndexed$_nth$arity$2(null, i__45939_46073);
markdown.links.parse_footnote_link(line_46074,footnotes);


var G__46075 = seq__45936_46070;
var G__46076 = chunk__45937_46071;
var G__46077 = count__45938_46072;
var G__46078 = (i__45939_46073 + (1));
seq__45936_46070 = G__46075;
chunk__45937_46071 = G__46076;
count__45938_46072 = G__46077;
i__45939_46073 = G__46078;
continue;
} else {
var temp__5823__auto___46079 = cljs.core.seq(seq__45936_46070);
if(temp__5823__auto___46079){
var seq__45936_46080__$1 = temp__5823__auto___46079;
if(cljs.core.chunked_seq_QMARK_(seq__45936_46080__$1)){
var c__5525__auto___46081 = cljs.core.chunk_first(seq__45936_46080__$1);
var G__46082 = cljs.core.chunk_rest(seq__45936_46080__$1);
var G__46083 = c__5525__auto___46081;
var G__46084 = cljs.core.count(c__5525__auto___46081);
var G__46085 = (0);
seq__45936_46070 = G__46082;
chunk__45937_46071 = G__46083;
count__45938_46072 = G__46084;
i__45939_46073 = G__46085;
continue;
} else {
var line_46086 = cljs.core.first(seq__45936_46080__$1);
markdown.links.parse_footnote_link(line_46086,footnotes);


var G__46089 = cljs.core.next(seq__45936_46080__$1);
var G__46090 = null;
var G__46091 = (0);
var G__46092 = (0);
seq__45936_46070 = G__46089;
chunk__45937_46071 = G__46090;
count__45938_46072 = G__46091;
i__45939_46073 = G__46092;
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
var vec__45955 = markdown.transformers.parse_metadata_headers(lines);
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45955,(0),null);
var num_lines = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45955,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [metadata,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(num_lines,lines)], null);
});
/**
 * processes input text line by line and outputs an HTML string
 */
markdown.core.md_to_html_string_STAR_ = (function markdown$core$md_to_html_string_STAR_(text,params){
var _STAR_substring_STAR__orig_val__45964 = markdown.common._STAR_substring_STAR_;
var _STAR_formatter_STAR__orig_val__45965 = markdown.transformers._STAR_formatter_STAR_;
var _STAR_substring_STAR__temp_val__45966 = (function (s,n){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.drop.cljs$core$IFn$_invoke$arity$2(n,s));
});
var _STAR_formatter_STAR__temp_val__45967 = markdown.core.format;
(markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__temp_val__45966);

(markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__temp_val__45967);

try{var params__$1 = (cljs.core.truth_(params)?cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc,cljs.core.PersistentArrayMap.EMPTY),params):null);
var lines = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text),"\n"].join('').split("\n");
var html = (new goog.string.StringBuffer(""));
var references = (cljs.core.truth_(new cljs.core.Keyword(null,"reference-links?","reference-links?",-2003778981).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_references(lines):null);
var footnotes = (cljs.core.truth_(new cljs.core.Keyword(null,"footnotes?","footnotes?",-1590157845).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_footnotes(lines):null);
var vec__45973 = (cljs.core.truth_(new cljs.core.Keyword(null,"parse-meta?","parse-meta?",-1938948742).cljs$core$IFn$_invoke$arity$1(params__$1))?markdown.core.parse_metadata(lines):new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,lines], null));
var metadata = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45973,(0),null);
var lines__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45973,(1),null);
var transformer = markdown.core.init_transformer(params__$1);
var G__45991_46104 = lines__$1;
var vec__45994_46105 = G__45991_46104;
var seq__45995_46106 = cljs.core.seq(vec__45994_46105);
var first__45996_46107 = cljs.core.first(seq__45995_46106);
var seq__45995_46108__$1 = cljs.core.next(seq__45995_46106);
var line_46109 = first__45996_46107;
var more_46110 = seq__45995_46108__$1;
var state_46111 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"clojurescript","clojurescript",-299769403),true,new cljs.core.Keyword(null,"references","references",882562509),references,new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205),footnotes,new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true], null),params__$1], 0));
var G__45991_46115__$1 = G__45991_46104;
var state_46116__$1 = state_46111;
while(true){
var vec__46001_46117 = G__45991_46115__$1;
var seq__46002_46118 = cljs.core.seq(vec__46001_46117);
var first__46003_46119 = cljs.core.first(seq__46002_46118);
var seq__46002_46120__$1 = cljs.core.next(seq__46002_46118);
var line_46121__$1 = first__46003_46119;
var more_46122__$1 = seq__46002_46120__$1;
var state_46123__$2 = state_46116__$1;
var line_46124__$2 = (cljs.core.truth_(new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749).cljs$core$IFn$_invoke$arity$1(state_46123__$2))?"":line_46121__$1);
var state_46125__$3 = (cljs.core.truth_(new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_46123__$2))?transformer(html,new cljs.core.Keyword(null,"buf","buf",-213913340).cljs$core$IFn$_invoke$arity$1(state_46123__$2),new cljs.core.Keyword(null,"next-line","next-line",-1187000287).cljs$core$IFn$_invoke$arity$1(state_46123__$2),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(state_46123__$2,new cljs.core.Keyword(null,"buf","buf",-213913340),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"lists","lists",-884730684),new cljs.core.Keyword(null,"next-line","next-line",-1187000287)], 0)),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),true)):state_46123__$2);
if(cljs.core.truth_(cljs.core.not_empty(more_46122__$1))){
var G__46126 = more_46122__$1;
var G__46127 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(transformer(html,line_46124__$2,cljs.core.first(more_46122__$1),cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(state_46125__$3,new cljs.core.Keyword(null,"skip-next-line?","skip-next-line?",1683617749))),new cljs.core.Keyword(null,"last-line-empty?","last-line-empty?",1279111527),cljs.core.empty_QMARK_(line_46124__$2.trim()));
G__45991_46115__$1 = G__46126;
state_46116__$1 = G__46127;
continue;
} else {
transformer(html.append(markdown.transformers.footer(new cljs.core.Keyword(null,"footnotes","footnotes",-1842778205).cljs$core$IFn$_invoke$arity$1(state_46125__$3))),line_46124__$2,"",cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(state_46125__$3,new cljs.core.Keyword(null,"eof","eof",-489063237),true));
}
break;
}

return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"metadata","metadata",1799301597),metadata,new cljs.core.Keyword(null,"html","html",-998796897),html.toString()], null);
}finally {(markdown.transformers._STAR_formatter_STAR_ = _STAR_formatter_STAR__orig_val__45965);

(markdown.common._STAR_substring_STAR_ = _STAR_substring_STAR__orig_val__45964);
}});
markdown.core.md__GT_html = (function markdown$core$md__GT_html(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46132 = arguments.length;
var i__5727__auto___46134 = (0);
while(true){
if((i__5727__auto___46134 < len__5726__auto___46132)){
args__5732__auto__.push((arguments[i__5727__auto___46134]));

var G__46136 = (i__5727__auto___46134 + (1));
i__5727__auto___46134 = G__46136;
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
(markdown.core.md__GT_html.cljs$lang$applyTo = (function (seq46005){
var G__46006 = cljs.core.first(seq46005);
var seq46005__$1 = cljs.core.next(seq46005);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46006,seq46005__$1);
}));

markdown.core.md__GT_html_with_meta = (function markdown$core$md__GT_html_with_meta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46137 = arguments.length;
var i__5727__auto___46138 = (0);
while(true){
if((i__5727__auto___46138 < len__5726__auto___46137)){
args__5732__auto__.push((arguments[i__5727__auto___46138]));

var G__46139 = (i__5727__auto___46138 + (1));
i__5727__auto___46138 = G__46139;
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
(markdown.core.md__GT_html_with_meta.cljs$lang$applyTo = (function (seq46007){
var G__46008 = cljs.core.first(seq46007);
var seq46007__$1 = cljs.core.next(seq46007);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46008,seq46007__$1);
}));

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtml = (function markdown$core$mdToHtml(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46140 = arguments.length;
var i__5727__auto___46141 = (0);
while(true){
if((i__5727__auto___46141 < len__5726__auto___46140)){
args__5732__auto__.push((arguments[i__5727__auto___46141]));

var G__46142 = (i__5727__auto___46141 + (1));
i__5727__auto___46141 = G__46142;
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
(markdown.core.mdToHtml.cljs$lang$applyTo = (function (seq46009){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq46009));
}));

/**
 * Js accessible wrapper
 */
markdown.core.mdToHtmlWithMeta = (function markdown$core$mdToHtmlWithMeta(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46144 = arguments.length;
var i__5727__auto___46145 = (0);
while(true){
if((i__5727__auto___46145 < len__5726__auto___46144)){
args__5732__auto__.push((arguments[i__5727__auto___46145]));

var G__46146 = (i__5727__auto___46145 + (1));
i__5727__auto___46145 = G__46146;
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
(markdown.core.mdToHtmlWithMeta.cljs$lang$applyTo = (function (seq46013){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq46013));
}));


//# sourceMappingURL=markdown.core.js.map
