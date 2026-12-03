goog.provide('worlds.helpers.prefix');
worlds.helpers.prefix.prefix_world_keys = (function worlds$helpers$prefix$prefix_world_keys(world,prefix){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),(function (nav_points){
return cljs.core.update_keys(nav_points,(function (p1__34007_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34007_SHARP_)].join(''));
}));
})),new cljs.core.Keyword(null,"grades","grades",256841857),(function (grades){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$prefix$prefix_world_keys_$_iter__34015(s__34016){
return (new cljs.core.LazySeq(null,(function (){
var s__34016__$1 = s__34016;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34016__$1);
if(temp__5823__auto__){
var s__34016__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34016__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34016__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34018 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34017 = (0);
while(true){
if((i__34017 < size__5479__auto__)){
var vec__34031 = cljs.core._nth(c__5478__auto__,i__34017);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34031,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34031,(1),null);
cljs.core.chunk_append(b__34018,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.update_keys(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade),((function (i__34017,vec__34031,id,grade,c__5478__auto__,size__5479__auto__,b__34018,s__34016__$2,temp__5823__auto__){
return (function (p1__34008_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34008_SHARP_)].join(''));
});})(i__34017,vec__34031,id,grade,c__5478__auto__,size__5479__auto__,b__34018,s__34016__$2,temp__5823__auto__))
))], null));

var G__34131 = (i__34017 + (1));
i__34017 = G__34131;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34018),worlds$helpers$prefix$prefix_world_keys_$_iter__34015(cljs.core.chunk_rest(s__34016__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34018),null);
}
} else {
var vec__34050 = cljs.core.first(s__34016__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34050,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34050,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.update_keys(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade),((function (vec__34050,id,grade,s__34016__$2,temp__5823__auto__){
return (function (p1__34008_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34008_SHARP_)].join(''));
});})(vec__34050,id,grade,s__34016__$2,temp__5823__auto__))
))], null),worlds$helpers$prefix$prefix_world_keys_$_iter__34015(cljs.core.rest(s__34016__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(grades);
})());
})),new cljs.core.Keyword(null,"tribes","tribes",2033849150),(function (tribes){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$prefix$prefix_world_keys_$_iter__34068(s__34069){
return (new cljs.core.LazySeq(null,(function (){
var s__34069__$1 = s__34069;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34069__$1);
if(temp__5823__auto__){
var s__34069__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34069__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34069__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34071 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34070 = (0);
while(true){
if((i__34070 < size__5479__auto__)){
var vec__34078 = cljs.core._nth(c__5478__auto__,i__34070);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34078,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34078,(1),null);
cljs.core.chunk_append(b__34071,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.update_keys(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe),((function (i__34070,vec__34078,id,tribe,c__5478__auto__,size__5479__auto__,b__34071,s__34069__$2,temp__5823__auto__){
return (function (p1__34009_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34009_SHARP_)].join(''));
});})(i__34070,vec__34078,id,tribe,c__5478__auto__,size__5479__auto__,b__34071,s__34069__$2,temp__5823__auto__))
)),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.update_keys(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe),((function (i__34070,vec__34078,id,tribe,c__5478__auto__,size__5479__auto__,b__34071,s__34069__$2,temp__5823__auto__){
return (function (p1__34010_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34010_SHARP_)].join(''));
});})(i__34070,vec__34078,id,tribe,c__5478__auto__,size__5479__auto__,b__34071,s__34069__$2,temp__5823__auto__))
))], null));

var G__34162 = (i__34070 + (1));
i__34070 = G__34162;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34071),worlds$helpers$prefix$prefix_world_keys_$_iter__34068(cljs.core.chunk_rest(s__34069__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34071),null);
}
} else {
var vec__34096 = cljs.core.first(s__34069__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34096,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34096,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.update_keys(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe),((function (vec__34096,id,tribe,s__34069__$2,temp__5823__auto__){
return (function (p1__34009_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34009_SHARP_)].join(''));
});})(vec__34096,id,tribe,s__34069__$2,temp__5823__auto__))
)),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.update_keys(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe),((function (vec__34096,id,tribe,s__34069__$2,temp__5823__auto__){
return (function (p1__34010_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34010_SHARP_)].join(''));
});})(vec__34096,id,tribe,s__34069__$2,temp__5823__auto__))
))], null),worlds$helpers$prefix$prefix_world_keys_$_iter__34068(cljs.core.rest(s__34069__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(tribes);
})());
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917)], null),(function (circles){
return cljs.core.update_keys(circles,(function (p1__34011_SHARP_){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1([cljs.core.name(prefix),"-",cljs.core.name(p1__34011_SHARP_)].join(''));
}));
}));
});

//# sourceMappingURL=worlds.helpers.prefix.js.map
