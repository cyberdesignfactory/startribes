goog.provide('cljs.analyzer.impl.namespaces');
/**
 * Given a libspec return a map of :as-alias alias, if was present. Return the
 * libspec with :as-alias elided. If the libspec was *only* :as-alias do not
 * return it.
 */
cljs.analyzer.impl.namespaces.check_and_remove_as_alias = (function cljs$analyzer$impl$namespaces$check_and_remove_as_alias(libspec){
if((((libspec instanceof cljs.core.Symbol)) || ((libspec instanceof cljs.core.Keyword)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec], null);
} else {
var vec__36976 = libspec;
var seq__36977 = cljs.core.seq(vec__36976);
var first__36978 = cljs.core.first(seq__36977);
var seq__36977__$1 = cljs.core.next(seq__36977);
var lib = first__36978;
var spec = seq__36977__$1;
var libspec__$1 = vec__36976;
var vec__36979 = cljs.core.split_with(cljs.core.complement(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),null], null), null)),spec);
var pre_spec = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36979,(0),null);
var vec__36982 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__36979,(1),null);
var seq__36983 = cljs.core.seq(vec__36982);
var first__36984 = cljs.core.first(seq__36983);
var seq__36983__$1 = cljs.core.next(seq__36983);
var _ = first__36984;
var first__36984__$1 = cljs.core.first(seq__36983__$1);
var seq__36983__$2 = cljs.core.next(seq__36983__$1);
var alias = first__36984__$1;
var post_spec = seq__36983__$2;
var post = vec__36982;
if(cljs.core.seq(post)){
var libspec_SINGLEQUOTE_ = cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [lib], null),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(pre_spec,post_spec));
if((alias instanceof cljs.core.Symbol)){
} else {
throw (new Error(["Assert failed: ",[":as-alias must be followed by a symbol, got: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias)].join(''),"\n","(symbol? alias)"].join('')));
}

var G__36999 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"as-alias","as-alias",82482467),cljs.core.PersistentArrayMap.createAsIfByAssoc([alias,lib])], null);
if((cljs.core.count(libspec_SINGLEQUOTE_) > (1))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__36999,new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec_SINGLEQUOTE_);
} else {
return G__36999;
}
} else {
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"libspec","libspec",1228503756),libspec__$1], null);
}
}
});
cljs.analyzer.impl.namespaces.check_as_alias_duplicates = (function cljs$analyzer$impl$namespaces$check_as_alias_duplicates(as_aliases,new_as_aliases){
var seq__37002 = cljs.core.seq(new_as_aliases);
var chunk__37003 = null;
var count__37004 = (0);
var i__37005 = (0);
while(true){
if((i__37005 < count__37004)){
var vec__37068 = chunk__37003.cljs$core$IIndexed$_nth$arity$2(null, i__37005);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37068,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37068,(1),null);
if((!(cljs.core.contains_QMARK_(as_aliases,alias)))){
} else {
throw (new Error(["Assert failed: ",["Duplicate :as-alias ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias),", already in use for lib ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(as_aliases,alias))].join(''),"\n","(not (contains? as-aliases alias))"].join('')));
}


var G__37178 = seq__37002;
var G__37179 = chunk__37003;
var G__37180 = count__37004;
var G__37181 = (i__37005 + (1));
seq__37002 = G__37178;
chunk__37003 = G__37179;
count__37004 = G__37180;
i__37005 = G__37181;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__37002);
if(temp__5823__auto__){
var seq__37002__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__37002__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__37002__$1);
var G__37182 = cljs.core.chunk_rest(seq__37002__$1);
var G__37183 = c__5525__auto__;
var G__37184 = cljs.core.count(c__5525__auto__);
var G__37185 = (0);
seq__37002 = G__37182;
chunk__37003 = G__37183;
count__37004 = G__37184;
i__37005 = G__37185;
continue;
} else {
var vec__37094 = cljs.core.first(seq__37002__$1);
var alias = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37094,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__37094,(1),null);
if((!(cljs.core.contains_QMARK_(as_aliases,alias)))){
} else {
throw (new Error(["Assert failed: ",["Duplicate :as-alias ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(alias),", already in use for lib ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(as_aliases,alias))].join(''),"\n","(not (contains? as-aliases alias))"].join('')));
}


var G__37205 = cljs.core.next(seq__37002__$1);
var G__37206 = null;
var G__37207 = (0);
var G__37208 = (0);
seq__37002 = G__37205;
chunk__37003 = G__37206;
count__37004 = G__37207;
i__37005 = G__37208;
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
 * Given libspecs, elide all :as-alias. Return a map of :libspecs (filtered)
 * and :as-aliases.
 */
cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_libspecs(var_args){
var G__37104 = arguments.length;
switch (G__37104) {
case 1:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$1 = (function (libspecs){
return cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2 = (function (libspecs,as_aliases){
var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),as_aliases,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__$1,libspec){
var map__37109 = cljs.analyzer.impl.namespaces.check_and_remove_as_alias(libspec);
var map__37109__$1 = cljs.core.__destructure_map(map__37109);
var as_alias = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37109__$1,new cljs.core.Keyword(null,"as-alias","as-alias",82482467));
var libspec__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37109__$1,new cljs.core.Keyword(null,"libspec","libspec",1228503756));
cljs.analyzer.impl.namespaces.check_as_alias_duplicates(new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798).cljs$core$IFn$_invoke$arity$1(ret__$1),as_alias);

var G__37114 = ret__$1;
var G__37114__$1 = (cljs.core.truth_(libspec__$1)?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__37114,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,libspec__$1):G__37114);
if(cljs.core.truth_(as_alias)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__37114__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_alias);
} else {
return G__37114__$1;
}
}),ret,libspecs);
}));

(cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$lang$maxFixedArity = 2);

cljs.analyzer.impl.namespaces.elide_aliases_from_ns_specs = (function cljs$analyzer$impl$namespaces$elide_aliases_from_ns_specs(ns_specs){

var ret = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.PersistentVector.EMPTY], null);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__37128,p__37129){
var map__37131 = p__37128;
var map__37131__$1 = cljs.core.__destructure_map(map__37131);
var ret__$1 = map__37131__$1;
var as_aliases = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37131__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var vec__37132 = p__37129;
var seq__37133 = cljs.core.seq(vec__37132);
var first__37134 = cljs.core.first(seq__37133);
var seq__37133__$1 = cljs.core.next(seq__37133);
var spec_key = first__37134;
var libspecs = seq__37133__$1;
if((!(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"refer-clojure","refer-clojure",813784440),spec_key)))){
var map__37139 = cljs.analyzer.impl.namespaces.elide_aliases_from_libspecs.cljs$core$IFn$_invoke$arity$2(libspecs,as_aliases);
var map__37139__$1 = cljs.core.__destructure_map(map__37139);
var as_aliases__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37139__$1,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798));
var libspecs__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37139__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195));
var G__37140 = ret__$1;
var G__37140__$1 = (((!(cljs.core.empty_QMARK_(as_aliases__$1))))?cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__37140,new cljs.core.Keyword(null,"as-aliases","as-aliases",1485064798),cljs.core.merge,as_aliases__$1):G__37140);
if((!(cljs.core.empty_QMARK_(libspecs__$1)))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(G__37140__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs__$1));
} else {
return G__37140__$1;
}
} else {
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(ret__$1,new cljs.core.Keyword(null,"libspecs","libspecs",59807195),cljs.core.conj,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(spec_key,libspecs));
}
}),ret,ns_specs);
});

//# sourceMappingURL=cljs.analyzer.impl.namespaces.js.map
