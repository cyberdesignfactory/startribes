goog.provide('worlds.helpers.translate');
worlds.helpers.translate.translate_world = (function worlds$helpers$translate$translate_world(world,p__33983){
var map__33984 = p__33983;
var map__33984__$1 = cljs.core.__destructure_map(map__33984);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33984__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33984__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),(function (nav_points){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$translate$translate_world_$_iter__33985(s__33986){
return (new cljs.core.LazySeq(null,(function (){
var s__33986__$1 = s__33986;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33986__$1);
if(temp__5823__auto__){
var s__33986__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__33986__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33986__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33988 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33987 = (0);
while(true){
if((i__33987 < size__5479__auto__)){
var vec__33989 = cljs.core._nth(c__5478__auto__,i__33987);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33989,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33989,(1),null);
cljs.core.chunk_append(b__33988,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__33987,vec__33989,id,nav_point,c__5478__auto__,size__5479__auto__,b__33988,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33971_SHARP_){
return (x + p1__33971_SHARP_);
});})(i__33987,vec__33989,id,nav_point,c__5478__auto__,size__5479__auto__,b__33988,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__33987,vec__33989,id,nav_point,c__5478__auto__,size__5479__auto__,b__33988,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33972_SHARP_){
return (y + p1__33972_SHARP_);
});})(i__33987,vec__33989,id,nav_point,c__5478__auto__,size__5479__auto__,b__33988,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34288 = (i__33987 + (1));
i__33987 = G__34288;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33988),worlds$helpers$translate$translate_world_$_iter__33985(cljs.core.chunk_rest(s__33986__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33988),null);
}
} else {
var vec__33992 = cljs.core.first(s__33986__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33992,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33992,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__33992,id,nav_point,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33971_SHARP_){
return (x + p1__33971_SHARP_);
});})(vec__33992,id,nav_point,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__33992,id,nav_point,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33972_SHARP_){
return (y + p1__33972_SHARP_);
});})(vec__33992,id,nav_point,s__33986__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__33985(cljs.core.rest(s__33986__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(nav_points);
})());
})),new cljs.core.Keyword(null,"grades","grades",256841857),(function (grades){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$translate$translate_world_$_iter__34003(s__34004){
return (new cljs.core.LazySeq(null,(function (){
var s__34004__$1 = s__34004;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34004__$1);
if(temp__5823__auto__){
var s__34004__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34004__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34004__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34006 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34005 = (0);
while(true){
if((i__34005 < size__5479__auto__)){
var vec__34012 = cljs.core._nth(c__5478__auto__,i__34005);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34012,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34012,(1),null);
cljs.core.chunk_append(b__34006,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34005,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34019(s__34020){
return (new cljs.core.LazySeq(null,((function (i__34005,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (){
var s__34020__$1 = s__34020;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34020__$1);
if(temp__5823__auto____$1){
var s__34020__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34020__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34020__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34022 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34021 = (0);
while(true){
if((i__34021 < size__5479__auto____$1)){
var vec__34025 = cljs.core._nth(c__5478__auto____$1,i__34021);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34025,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34025,(1),null);
cljs.core.chunk_append(b__34022,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34021,i__34005,vec__34025,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34022,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33973_SHARP_){
return (x + p1__33973_SHARP_);
});})(i__34021,i__34005,vec__34025,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34022,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34021,i__34005,vec__34025,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34022,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33974_SHARP_){
return (y + p1__33974_SHARP_);
});})(i__34021,i__34005,vec__34025,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34022,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34316 = (i__34021 + (1));
i__34021 = G__34316;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34022),worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34019(cljs.core.chunk_rest(s__34020__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34022),null);
}
} else {
var vec__34034 = cljs.core.first(s__34020__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34034,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34034,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34005,vec__34034,id__$1,resource,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33973_SHARP_){
return (x + p1__33973_SHARP_);
});})(i__34005,vec__34034,id__$1,resource,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34005,vec__34034,id__$1,resource,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33974_SHARP_){
return (y + p1__33974_SHARP_);
});})(i__34005,vec__34034,id__$1,resource,s__34020__$2,temp__5823__auto____$1,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34019(cljs.core.rest(s__34020__$2)));
}
} else {
return null;
}
break;
}
});})(i__34005,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
,null,null));
});})(i__34005,vec__34012,id,grade,c__5478__auto__,size__5479__auto__,b__34006,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade));
})()))], null));

var G__34331 = (i__34005 + (1));
i__34005 = G__34331;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34006),worlds$helpers$translate$translate_world_$_iter__34003(cljs.core.chunk_rest(s__34004__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34006),null);
}
} else {
var vec__34053 = cljs.core.first(s__34004__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34053,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34053,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34059(s__34060){
return (new cljs.core.LazySeq(null,(function (){
var s__34060__$1 = s__34060;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34060__$1);
if(temp__5823__auto____$1){
var s__34060__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34060__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34060__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34062 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34061 = (0);
while(true){
if((i__34061 < size__5479__auto__)){
var vec__34072 = cljs.core._nth(c__5478__auto__,i__34061);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34072,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34072,(1),null);
cljs.core.chunk_append(b__34062,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34061,vec__34072,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34062,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33973_SHARP_){
return (x + p1__33973_SHARP_);
});})(i__34061,vec__34072,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34062,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34061,vec__34072,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34062,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33974_SHARP_){
return (y + p1__33974_SHARP_);
});})(i__34061,vec__34072,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34062,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34356 = (i__34061 + (1));
i__34061 = G__34356;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34062),worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34059(cljs.core.chunk_rest(s__34060__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34062),null);
}
} else {
var vec__34085 = cljs.core.first(s__34060__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34085,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34085,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34085,id__$1,resource,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33973_SHARP_){
return (x + p1__33973_SHARP_);
});})(vec__34085,id__$1,resource,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34085,id__$1,resource,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33974_SHARP_){
return (y + p1__33974_SHARP_);
});})(vec__34085,id__$1,resource,s__34060__$2,temp__5823__auto____$1,vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34003_$_iter__34059(cljs.core.rest(s__34060__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34053,id,grade,s__34004__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade));
})()))], null),worlds$helpers$translate$translate_world_$_iter__34003(cljs.core.rest(s__34004__$2)));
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
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"terrain","terrain",704966005),new cljs.core.Keyword(null,"circles","circles",-1947060917)], null),(function (circles){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$translate$translate_world_$_iter__34099(s__34100){
return (new cljs.core.LazySeq(null,(function (){
var s__34100__$1 = s__34100;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34100__$1);
if(temp__5823__auto__){
var s__34100__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34100__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34100__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34102 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34101 = (0);
while(true){
if((i__34101 < size__5479__auto__)){
var vec__34106 = cljs.core._nth(c__5478__auto__,i__34101);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34106,(0),null);
var circle = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34106,(1),null);
cljs.core.chunk_append(b__34102,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(circle,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34101,vec__34106,id,circle,c__5478__auto__,size__5479__auto__,b__34102,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33976_SHARP_){
return (x + p1__33976_SHARP_);
});})(i__34101,vec__34106,id,circle,c__5478__auto__,size__5479__auto__,b__34102,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34101,vec__34106,id,circle,c__5478__auto__,size__5479__auto__,b__34102,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33977_SHARP_){
return (y + p1__33977_SHARP_);
});})(i__34101,vec__34106,id,circle,c__5478__auto__,size__5479__auto__,b__34102,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34398 = (i__34101 + (1));
i__34101 = G__34398;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34102),worlds$helpers$translate$translate_world_$_iter__34099(cljs.core.chunk_rest(s__34100__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34102),null);
}
} else {
var vec__34109 = cljs.core.first(s__34100__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34109,(0),null);
var circle = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34109,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(circle,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34109,id,circle,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33976_SHARP_){
return (x + p1__33976_SHARP_);
});})(vec__34109,id,circle,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34109,id,circle,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33977_SHARP_){
return (y + p1__33977_SHARP_);
});})(vec__34109,id,circle,s__34100__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34099(cljs.core.rest(s__34100__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(circles);
})());
})),new cljs.core.Keyword(null,"tribes","tribes",2033849150),(function (tribes){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$translate$translate_world_$_iter__34124(s__34125){
return (new cljs.core.LazySeq(null,(function (){
var s__34125__$1 = s__34125;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34125__$1);
if(temp__5823__auto__){
var s__34125__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34125__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34125__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34127 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34126 = (0);
while(true){
if((i__34126 < size__5479__auto__)){
var vec__34132 = cljs.core._nth(c__5478__auto__,i__34126);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34132,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34132,(1),null);
cljs.core.chunk_append(b__34127,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34135(s__34136){
return (new cljs.core.LazySeq(null,((function (i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (){
var s__34136__$1 = s__34136;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34136__$1);
if(temp__5823__auto____$1){
var s__34136__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34136__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34136__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34138 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34137 = (0);
while(true){
if((i__34137 < size__5479__auto____$1)){
var vec__34142 = cljs.core._nth(c__5478__auto____$1,i__34137);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34142,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34142,(1),null);
cljs.core.chunk_append(b__34138,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34137,i__34126,vec__34142,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34138,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33978_SHARP_){
return (x + p1__33978_SHARP_);
});})(i__34137,i__34126,vec__34142,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34138,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34137,i__34126,vec__34142,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34138,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33979_SHARP_){
return (y + p1__33979_SHARP_);
});})(i__34137,i__34126,vec__34142,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34138,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34420 = (i__34137 + (1));
i__34137 = G__34420;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34138),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34135(cljs.core.chunk_rest(s__34136__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34138),null);
}
} else {
var vec__34152 = cljs.core.first(s__34136__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34152,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34152,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34126,vec__34152,id__$1,base,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33978_SHARP_){
return (x + p1__33978_SHARP_);
});})(i__34126,vec__34152,id__$1,base,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34126,vec__34152,id__$1,base,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33979_SHARP_){
return (y + p1__33979_SHARP_);
});})(i__34126,vec__34152,id__$1,base,s__34136__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34135(cljs.core.rest(s__34136__$2)));
}
} else {
return null;
}
break;
}
});})(i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
,null,null));
});})(i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe));
})())),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34163(s__34164){
return (new cljs.core.LazySeq(null,((function (i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (){
var s__34164__$1 = s__34164;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34164__$1);
if(temp__5823__auto____$1){
var s__34164__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34164__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34164__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34166 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34165 = (0);
while(true){
if((i__34165 < size__5479__auto____$1)){
var vec__34170 = cljs.core._nth(c__5478__auto____$1,i__34165);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34170,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34170,(1),null);
cljs.core.chunk_append(b__34166,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34165,i__34126,vec__34170,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34166,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33981_SHARP_){
return (x + p1__33981_SHARP_);
});})(i__34165,i__34126,vec__34170,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34166,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34165,i__34126,vec__34170,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34166,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33982_SHARP_){
return (y + p1__33982_SHARP_);
});})(i__34165,i__34126,vec__34170,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34166,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34430 = (i__34165 + (1));
i__34165 = G__34430;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34166),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34163(cljs.core.chunk_rest(s__34164__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34166),null);
}
} else {
var vec__34177 = cljs.core.first(s__34164__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34177,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34177,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34126,vec__34177,id__$1,ship,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33981_SHARP_){
return (x + p1__33981_SHARP_);
});})(i__34126,vec__34177,id__$1,ship,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34126,vec__34177,id__$1,ship,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33982_SHARP_){
return (y + p1__33982_SHARP_);
});})(i__34126,vec__34177,id__$1,ship,s__34164__$2,temp__5823__auto____$1,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34163(cljs.core.rest(s__34164__$2)));
}
} else {
return null;
}
break;
}
});})(i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
,null,null));
});})(i__34126,vec__34132,id,tribe,c__5478__auto__,size__5479__auto__,b__34127,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe));
})()))], null));

var G__34437 = (i__34126 + (1));
i__34126 = G__34437;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34127),worlds$helpers$translate$translate_world_$_iter__34124(cljs.core.chunk_rest(s__34125__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34127),null);
}
} else {
var vec__34189 = cljs.core.first(s__34125__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34189,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34189,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34195(s__34196){
return (new cljs.core.LazySeq(null,(function (){
var s__34196__$1 = s__34196;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34196__$1);
if(temp__5823__auto____$1){
var s__34196__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34196__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34196__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34198 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34197 = (0);
while(true){
if((i__34197 < size__5479__auto__)){
var vec__34199 = cljs.core._nth(c__5478__auto__,i__34197);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34199,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34199,(1),null);
cljs.core.chunk_append(b__34198,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34197,vec__34199,id__$1,base,c__5478__auto__,size__5479__auto__,b__34198,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33978_SHARP_){
return (x + p1__33978_SHARP_);
});})(i__34197,vec__34199,id__$1,base,c__5478__auto__,size__5479__auto__,b__34198,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34197,vec__34199,id__$1,base,c__5478__auto__,size__5479__auto__,b__34198,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33979_SHARP_){
return (y + p1__33979_SHARP_);
});})(i__34197,vec__34199,id__$1,base,c__5478__auto__,size__5479__auto__,b__34198,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34462 = (i__34197 + (1));
i__34197 = G__34462;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34198),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34195(cljs.core.chunk_rest(s__34196__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34198),null);
}
} else {
var vec__34208 = cljs.core.first(s__34196__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34208,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34208,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34208,id__$1,base,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33978_SHARP_){
return (x + p1__33978_SHARP_);
});})(vec__34208,id__$1,base,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34208,id__$1,base,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33979_SHARP_){
return (y + p1__33979_SHARP_);
});})(vec__34208,id__$1,base,s__34196__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34195(cljs.core.rest(s__34196__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe));
})())),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34219(s__34220){
return (new cljs.core.LazySeq(null,(function (){
var s__34220__$1 = s__34220;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34220__$1);
if(temp__5823__auto____$1){
var s__34220__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34220__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34220__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34222 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34221 = (0);
while(true){
if((i__34221 < size__5479__auto__)){
var vec__34226 = cljs.core._nth(c__5478__auto__,i__34221);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34226,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34226,(1),null);
cljs.core.chunk_append(b__34222,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34221,vec__34226,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34222,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33981_SHARP_){
return (x + p1__33981_SHARP_);
});})(i__34221,vec__34226,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34222,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34221,vec__34226,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34222,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33982_SHARP_){
return (y + p1__33982_SHARP_);
});})(i__34221,vec__34226,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34222,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null));

var G__34477 = (i__34221 + (1));
i__34221 = G__34477;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34222),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34219(cljs.core.chunk_rest(s__34220__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34222),null);
}
} else {
var vec__34238 = cljs.core.first(s__34220__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34238,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34238,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34238,id__$1,ship,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33981_SHARP_){
return (x + p1__33981_SHARP_);
});})(vec__34238,id__$1,ship,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34238,id__$1,ship,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y){
return (function (p1__33982_SHARP_){
return (y + p1__33982_SHARP_);
});})(vec__34238,id__$1,ship,s__34220__$2,temp__5823__auto____$1,vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
)], null),worlds$helpers$translate$translate_world_$_iter__34124_$_iter__34219(cljs.core.rest(s__34220__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34189,id,tribe,s__34125__$2,temp__5823__auto__,map__33984,map__33984__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe));
})()))], null),worlds$helpers$translate$translate_world_$_iter__34124(cljs.core.rest(s__34125__$2)));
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
}));
});

//# sourceMappingURL=worlds.helpers.translate.js.map
