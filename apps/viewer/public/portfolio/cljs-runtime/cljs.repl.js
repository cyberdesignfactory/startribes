goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__40851){
var map__40876 = p__40851;
var map__40876__$1 = cljs.core.__destructure_map(map__40876);
var m = map__40876__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40876__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__40876__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return [(function (){var temp__5823__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5823__auto__)){
var ns = temp__5823__auto__;
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns),"/"].join('');
} else {
return null;
}
})(),cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('');
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__40952_41300 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__40953_41301 = null;
var count__40954_41302 = (0);
var i__40955_41303 = (0);
while(true){
if((i__40955_41303 < count__40954_41302)){
var f_41305 = chunk__40953_41301.cljs$core$IIndexed$_nth$arity$2(null, i__40955_41303);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_41305], 0));


var G__41306 = seq__40952_41300;
var G__41307 = chunk__40953_41301;
var G__41308 = count__40954_41302;
var G__41309 = (i__40955_41303 + (1));
seq__40952_41300 = G__41306;
chunk__40953_41301 = G__41307;
count__40954_41302 = G__41308;
i__40955_41303 = G__41309;
continue;
} else {
var temp__5823__auto___41310 = cljs.core.seq(seq__40952_41300);
if(temp__5823__auto___41310){
var seq__40952_41312__$1 = temp__5823__auto___41310;
if(cljs.core.chunked_seq_QMARK_(seq__40952_41312__$1)){
var c__5525__auto___41316 = cljs.core.chunk_first(seq__40952_41312__$1);
var G__41317 = cljs.core.chunk_rest(seq__40952_41312__$1);
var G__41318 = c__5525__auto___41316;
var G__41319 = cljs.core.count(c__5525__auto___41316);
var G__41320 = (0);
seq__40952_41300 = G__41317;
chunk__40953_41301 = G__41318;
count__40954_41302 = G__41319;
i__40955_41303 = G__41320;
continue;
} else {
var f_41321 = cljs.core.first(seq__40952_41312__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_41321], 0));


var G__41322 = cljs.core.next(seq__40952_41312__$1);
var G__41323 = null;
var G__41324 = (0);
var G__41325 = (0);
seq__40952_41300 = G__41322;
chunk__40953_41301 = G__41323;
count__40954_41302 = G__41324;
i__40955_41303 = G__41325;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_41326 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_41326], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_41326)))?cljs.core.second(arglists_41326):arglists_41326)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n  Please see http://clojure.org/special_forms#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))].join('')], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__40990_41334 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__40991_41335 = null;
var count__40992_41336 = (0);
var i__40993_41337 = (0);
while(true){
if((i__40993_41337 < count__40992_41336)){
var vec__41019_41338 = chunk__40991_41335.cljs$core$IIndexed$_nth$arity$2(null, i__40993_41337);
var name_41339 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41019_41338,(0),null);
var map__41022_41340 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41019_41338,(1),null);
var map__41022_41341__$1 = cljs.core.__destructure_map(map__41022_41340);
var doc_41342 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41022_41341__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_41343 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41022_41341__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_41339], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_41343], 0));

if(cljs.core.truth_(doc_41342)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_41342], 0));
} else {
}


var G__41345 = seq__40990_41334;
var G__41346 = chunk__40991_41335;
var G__41347 = count__40992_41336;
var G__41348 = (i__40993_41337 + (1));
seq__40990_41334 = G__41345;
chunk__40991_41335 = G__41346;
count__40992_41336 = G__41347;
i__40993_41337 = G__41348;
continue;
} else {
var temp__5823__auto___41349 = cljs.core.seq(seq__40990_41334);
if(temp__5823__auto___41349){
var seq__40990_41353__$1 = temp__5823__auto___41349;
if(cljs.core.chunked_seq_QMARK_(seq__40990_41353__$1)){
var c__5525__auto___41354 = cljs.core.chunk_first(seq__40990_41353__$1);
var G__41355 = cljs.core.chunk_rest(seq__40990_41353__$1);
var G__41356 = c__5525__auto___41354;
var G__41357 = cljs.core.count(c__5525__auto___41354);
var G__41358 = (0);
seq__40990_41334 = G__41355;
chunk__40991_41335 = G__41356;
count__40992_41336 = G__41357;
i__40993_41337 = G__41358;
continue;
} else {
var vec__41037_41359 = cljs.core.first(seq__40990_41353__$1);
var name_41360 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41037_41359,(0),null);
var map__41040_41361 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41037_41359,(1),null);
var map__41040_41362__$1 = cljs.core.__destructure_map(map__41040_41361);
var doc_41363 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41040_41362__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_41364 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41040_41362__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_41360], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_41364], 0));

if(cljs.core.truth_(doc_41363)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_41363], 0));
} else {
}


var G__41365 = cljs.core.next(seq__40990_41353__$1);
var G__41366 = null;
var G__41367 = (0);
var G__41368 = (0);
seq__40990_41334 = G__41365;
chunk__40991_41335 = G__41366;
count__40992_41336 = G__41367;
i__40993_41337 = G__41368;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5823__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n)),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5823__auto__)){
var fnspec = temp__5823__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__41051 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__41052 = null;
var count__41053 = (0);
var i__41054 = (0);
while(true){
if((i__41054 < count__41053)){
var role = chunk__41052.cljs$core$IIndexed$_nth$arity$2(null, i__41054);
var temp__5823__auto___41372__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___41372__$1)){
var spec_41373 = temp__5823__auto___41372__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_41373)], 0));
} else {
}


var G__41374 = seq__41051;
var G__41375 = chunk__41052;
var G__41376 = count__41053;
var G__41377 = (i__41054 + (1));
seq__41051 = G__41374;
chunk__41052 = G__41375;
count__41053 = G__41376;
i__41054 = G__41377;
continue;
} else {
var temp__5823__auto____$1 = cljs.core.seq(seq__41051);
if(temp__5823__auto____$1){
var seq__41051__$1 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__41051__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__41051__$1);
var G__41379 = cljs.core.chunk_rest(seq__41051__$1);
var G__41380 = c__5525__auto__;
var G__41381 = cljs.core.count(c__5525__auto__);
var G__41382 = (0);
seq__41051 = G__41379;
chunk__41052 = G__41380;
count__41053 = G__41381;
i__41054 = G__41382;
continue;
} else {
var role = cljs.core.first(seq__41051__$1);
var temp__5823__auto___41383__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5823__auto___41383__$2)){
var spec_41384 = temp__5823__auto___41383__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([["\n ",cljs.core.name(role),":"].join(''),cljs.spec.alpha.describe(spec_41384)], 0));
} else {
}


var G__41385 = cljs.core.next(seq__41051__$1);
var G__41386 = null;
var G__41387 = (0);
var G__41388 = (0);
seq__41051 = G__41385;
chunk__41052 = G__41386;
count__41053 = G__41387;
i__41054 = G__41388;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__41109 = datafied_throwable;
var map__41109__$1 = cljs.core.__destructure_map(map__41109);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41109__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41109__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__41109__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__41110 = cljs.core.last(via);
var map__41110__$1 = cljs.core.__destructure_map(map__41110);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41110__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41110__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41110__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__41111 = data;
var map__41111__$1 = cljs.core.__destructure_map(map__41111);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41111__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41111__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41111__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__41112 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__41112__$1 = cljs.core.__destructure_map(map__41112);
var top_data = map__41112__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41112__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__41121 = phase;
var G__41121__$1 = (((G__41121 instanceof cljs.core.Keyword))?G__41121.fqn:null);
switch (G__41121__$1) {
case "read-source":
var map__41123 = data;
var map__41123__$1 = cljs.core.__destructure_map(map__41123);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41123__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41123__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__41129 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__41129__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41129,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__41129);
var G__41129__$2 = (cljs.core.truth_((function (){var fexpr__41132 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__41132.cljs$core$IFn$_invoke$arity$1 ? fexpr__41132.cljs$core$IFn$_invoke$arity$1(source) : fexpr__41132.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__41129__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__41129__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41129__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__41129__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__41133 = top_data;
var G__41133__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41133,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__41133);
var G__41133__$2 = (cljs.core.truth_((function (){var fexpr__41135 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__41135.cljs$core$IFn$_invoke$arity$1 ? fexpr__41135.cljs$core$IFn$_invoke$arity$1(source) : fexpr__41135.call(null, source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__41133__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__41133__$1);
var G__41133__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41133__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__41133__$2);
var G__41133__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41133__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__41133__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41133__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__41133__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__41141 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41141,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41141,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41141,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41141,(3),null);
var G__41145 = top_data;
var G__41145__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41145,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__41145);
var G__41145__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41145__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__41145__$1);
var G__41145__$3 = (cljs.core.truth_((function (){var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41145__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__41145__$2);
var G__41145__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41145__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__41145__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41145__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__41145__$4;
}

break;
case "execution":
var vec__41159 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41159,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41159,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41159,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__41159,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__41103_SHARP_){
var or__5002__auto__ = (p1__41103_SHARP_ == null);
if(or__5002__auto__){
return or__5002__auto__;
} else {
var fexpr__41166 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__41166.cljs$core$IFn$_invoke$arity$1 ? fexpr__41166.cljs$core$IFn$_invoke$arity$1(p1__41103_SHARP_) : fexpr__41166.call(null, p1__41103_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return line;
}
})();
var G__41171 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__41171__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41171,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__41171);
var G__41171__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41171__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__41171__$1);
var G__41171__$3 = (cljs.core.truth_((function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var and__5000__auto__ = source__$1;
if(cljs.core.truth_(and__5000__auto__)){
return method;
} else {
return and__5000__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41171__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5002__auto__ = fn;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__41171__$2);
var G__41171__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41171__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__41171__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__41171__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__41171__$4;
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__41121__$1)].join('')));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__41197){
var map__41198 = p__41197;
var map__41198__$1 = cljs.core.__destructure_map(map__41198);
var triage_data = map__41198__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__41198__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = [cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = source;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "<cljs repl>";
}
})()),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5002__auto__ = line;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (1);
}
})()),(cljs.core.truth_(column)?[":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)].join(''):"")].join('');
var class_name = cljs.core.name((function (){var or__5002__auto__ = class$;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":[" (",simple_class,")"].join(''));
var format = goog.string.format;
var G__41204 = phase;
var G__41204__$1 = (((G__41204 instanceof cljs.core.Keyword))?G__41204.fqn:null);
switch (G__41204__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null, "Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__41205 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__41206 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__41207 = loc;
var G__41208 = (cljs.core.truth_(spec)?(function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__41209_41399 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__41210_41400 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__41211_41401 = true;
var _STAR_print_fn_STAR__temp_val__41212_41402 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__41211_41401);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__41212_41402);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__41189_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__41189_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__41210_41400);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__41209_41399);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null, "%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__41205,G__41206,G__41207,G__41208) : format.call(null, G__41205,G__41206,G__41207,G__41208));

break;
case "macroexpansion":
var G__41220 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__41221 = cause_type;
var G__41222 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__41223 = loc;
var G__41224 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__41220,G__41221,G__41222,G__41223,G__41224) : format.call(null, G__41220,G__41221,G__41222,G__41223,G__41224));

break;
case "compile-syntax-check":
var G__41227 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__41228 = cause_type;
var G__41229 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__41230 = loc;
var G__41231 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__41227,G__41228,G__41229,G__41230,G__41231) : format.call(null, G__41227,G__41228,G__41229,G__41230,G__41231));

break;
case "compilation":
var G__41235 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__41236 = cause_type;
var G__41237 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__41238 = loc;
var G__41239 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__41235,G__41236,G__41237,G__41238,G__41239) : format.call(null, G__41235,G__41236,G__41237,G__41238,G__41239));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null, "Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__41247 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__41248 = symbol;
var G__41249 = loc;
var G__41250 = (function (){var sb__5647__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__41256_41410 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__41257_41411 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__41258_41412 = true;
var _STAR_print_fn_STAR__temp_val__41259_41413 = (function (x__5648__auto__){
return sb__5647__auto__.append(x__5648__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__41258_41412);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__41259_41413);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__41195_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__41195_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__41257_41411);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__41256_41410);
}
return cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5647__auto__);
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__41247,G__41248,G__41249,G__41250) : format.call(null, G__41247,G__41248,G__41249,G__41250));
} else {
var G__41282 = "Execution error%s at %s(%s).\n%s\n";
var G__41283 = cause_type;
var G__41284 = (cljs.core.truth_(symbol)?[cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)," "].join(''):"");
var G__41285 = loc;
var G__41286 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__41282,G__41283,G__41284,G__41285,G__41286) : format.call(null, G__41282,G__41283,G__41284,G__41285,G__41286));
}

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__41204__$1)].join('')));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
