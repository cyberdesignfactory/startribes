goog.provide('worlds.helpers.scale');
worlds.helpers.scale.scale_world = (function worlds$helpers$scale$scale_world(world,p__34245){
var map__34246 = p__34245;
var map__34246__$1 = cljs.core.__destructure_map(map__34246);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34246__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__34246__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(cljs.core.update.cljs$core$IFn$_invoke$arity$3(world,new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076),(function (nav_points){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$scale$scale_world_$_iter__34250(s__34251){
return (new cljs.core.LazySeq(null,(function (){
var s__34251__$1 = s__34251;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34251__$1);
if(temp__5823__auto__){
var s__34251__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34251__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34251__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34253 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34252 = (0);
while(true){
if((i__34252 < size__5479__auto__)){
var vec__34256 = cljs.core._nth(c__5478__auto__,i__34252);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34256,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34256,(1),null);
cljs.core.chunk_append(b__34253,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34252,vec__34256,id,nav_point,c__5478__auto__,size__5479__auto__,b__34253,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34234_SHARP_){
return (x * p1__34234_SHARP_);
});})(i__34252,vec__34256,id,nav_point,c__5478__auto__,size__5479__auto__,b__34253,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34252,vec__34256,id,nav_point,c__5478__auto__,size__5479__auto__,b__34253,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34235_SHARP_){
return (y * p1__34235_SHARP_);
});})(i__34252,vec__34256,id,nav_point,c__5478__auto__,size__5479__auto__,b__34253,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34681 = (i__34252 + (1));
i__34252 = G__34681;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34253),worlds$helpers$scale$scale_world_$_iter__34250(cljs.core.chunk_rest(s__34251__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34253),null);
}
} else {
var vec__34273 = cljs.core.first(s__34251__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34273,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34273,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34273,id,nav_point,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34234_SHARP_){
return (x * p1__34234_SHARP_);
});})(vec__34273,id,nav_point,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34273,id,nav_point,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34235_SHARP_){
return (y * p1__34235_SHARP_);
});})(vec__34273,id,nav_point,s__34251__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34250(cljs.core.rest(s__34251__$2)));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$scale$scale_world_$_iter__34277(s__34278){
return (new cljs.core.LazySeq(null,(function (){
var s__34278__$1 = s__34278;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34278__$1);
if(temp__5823__auto__){
var s__34278__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34278__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34278__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34280 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34279 = (0);
while(true){
if((i__34279 < size__5479__auto__)){
var vec__34289 = cljs.core._nth(c__5478__auto__,i__34279);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34289,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34289,(1),null);
cljs.core.chunk_append(b__34280,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34279,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34293(s__34294){
return (new cljs.core.LazySeq(null,((function (i__34279,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (){
var s__34294__$1 = s__34294;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34294__$1);
if(temp__5823__auto____$1){
var s__34294__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34294__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34294__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34296 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34295 = (0);
while(true){
if((i__34295 < size__5479__auto____$1)){
var vec__34306 = cljs.core._nth(c__5478__auto____$1,i__34295);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34306,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34306,(1),null);
cljs.core.chunk_append(b__34296,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34295,i__34279,vec__34306,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34296,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34236_SHARP_){
return (x * p1__34236_SHARP_);
});})(i__34295,i__34279,vec__34306,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34296,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34295,i__34279,vec__34306,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34296,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34237_SHARP_){
return (y * p1__34237_SHARP_);
});})(i__34295,i__34279,vec__34306,id__$1,resource,c__5478__auto____$1,size__5479__auto____$1,b__34296,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34702 = (i__34295 + (1));
i__34295 = G__34702;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34296),worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34293(cljs.core.chunk_rest(s__34294__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34296),null);
}
} else {
var vec__34313 = cljs.core.first(s__34294__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34313,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34313,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34279,vec__34313,id__$1,resource,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34236_SHARP_){
return (x * p1__34236_SHARP_);
});})(i__34279,vec__34313,id__$1,resource,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34279,vec__34313,id__$1,resource,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34237_SHARP_){
return (y * p1__34237_SHARP_);
});})(i__34279,vec__34313,id__$1,resource,s__34294__$2,temp__5823__auto____$1,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34293(cljs.core.rest(s__34294__$2)));
}
} else {
return null;
}
break;
}
});})(i__34279,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
,null,null));
});})(i__34279,vec__34289,id,grade,c__5478__auto__,size__5479__auto__,b__34280,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade));
})()))], null));

var G__34711 = (i__34279 + (1));
i__34279 = G__34711;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34280),worlds$helpers$scale$scale_world_$_iter__34277(cljs.core.chunk_rest(s__34278__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34280),null);
}
} else {
var vec__34348 = cljs.core.first(s__34278__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34348,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34348,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(grade,new cljs.core.Keyword(null,"resources","resources",1632806811),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34351(s__34352){
return (new cljs.core.LazySeq(null,(function (){
var s__34352__$1 = s__34352;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34352__$1);
if(temp__5823__auto____$1){
var s__34352__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34352__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34352__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34354 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34353 = (0);
while(true){
if((i__34353 < size__5479__auto__)){
var vec__34357 = cljs.core._nth(c__5478__auto__,i__34353);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34357,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34357,(1),null);
cljs.core.chunk_append(b__34354,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34353,vec__34357,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34354,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34236_SHARP_){
return (x * p1__34236_SHARP_);
});})(i__34353,vec__34357,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34354,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34353,vec__34357,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34354,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34237_SHARP_){
return (y * p1__34237_SHARP_);
});})(i__34353,vec__34357,id__$1,resource,c__5478__auto__,size__5479__auto__,b__34354,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34715 = (i__34353 + (1));
i__34353 = G__34715;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34354),worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34351(cljs.core.chunk_rest(s__34352__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34354),null);
}
} else {
var vec__34372 = cljs.core.first(s__34352__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34372,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34372,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34372,id__$1,resource,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34236_SHARP_){
return (x * p1__34236_SHARP_);
});})(vec__34372,id__$1,resource,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34372,id__$1,resource,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34237_SHARP_){
return (y * p1__34237_SHARP_);
});})(vec__34372,id__$1,resource,s__34352__$2,temp__5823__auto____$1,vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34277_$_iter__34351(cljs.core.rest(s__34352__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34348,id,grade,s__34278__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade));
})()))], null),worlds$helpers$scale$scale_world_$_iter__34277(cljs.core.rest(s__34278__$2)));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = (function worlds$helpers$scale$scale_world_$_iter__34408(s__34409){
return (new cljs.core.LazySeq(null,(function (){
var s__34409__$1 = s__34409;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__34409__$1);
if(temp__5823__auto__){
var s__34409__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__34409__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34409__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34411 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34410 = (0);
while(true){
if((i__34410 < size__5479__auto__)){
var vec__34427 = cljs.core._nth(c__5478__auto__,i__34410);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34427,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34427,(1),null);
cljs.core.chunk_append(b__34411,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34463(s__34464){
return (new cljs.core.LazySeq(null,((function (i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (){
var s__34464__$1 = s__34464;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34464__$1);
if(temp__5823__auto____$1){
var s__34464__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34464__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34464__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34466 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34465 = (0);
while(true){
if((i__34465 < size__5479__auto____$1)){
var vec__34478 = cljs.core._nth(c__5478__auto____$1,i__34465);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34478,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34478,(1),null);
cljs.core.chunk_append(b__34466,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34465,i__34410,vec__34478,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34466,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34241_SHARP_){
return (x * p1__34241_SHARP_);
});})(i__34465,i__34410,vec__34478,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34466,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34465,i__34410,vec__34478,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34466,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34242_SHARP_){
return (y * p1__34242_SHARP_);
});})(i__34465,i__34410,vec__34478,id__$1,base,c__5478__auto____$1,size__5479__auto____$1,b__34466,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34723 = (i__34465 + (1));
i__34465 = G__34723;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34466),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34463(cljs.core.chunk_rest(s__34464__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34466),null);
}
} else {
var vec__34493 = cljs.core.first(s__34464__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34493,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34493,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34410,vec__34493,id__$1,base,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34241_SHARP_){
return (x * p1__34241_SHARP_);
});})(i__34410,vec__34493,id__$1,base,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34410,vec__34493,id__$1,base,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34242_SHARP_){
return (y * p1__34242_SHARP_);
});})(i__34410,vec__34493,id__$1,base,s__34464__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34463(cljs.core.rest(s__34464__$2)));
}
} else {
return null;
}
break;
}
});})(i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
,null,null));
});})(i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe));
})())),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34538(s__34539){
return (new cljs.core.LazySeq(null,((function (i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (){
var s__34539__$1 = s__34539;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34539__$1);
if(temp__5823__auto____$1){
var s__34539__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34539__$2)){
var c__5478__auto____$1 = cljs.core.chunk_first(s__34539__$2);
var size__5479__auto____$1 = cljs.core.count(c__5478__auto____$1);
var b__34541 = cljs.core.chunk_buffer(size__5479__auto____$1);
if((function (){var i__34540 = (0);
while(true){
if((i__34540 < size__5479__auto____$1)){
var vec__34556 = cljs.core._nth(c__5478__auto____$1,i__34540);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34556,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34556,(1),null);
cljs.core.chunk_append(b__34541,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34540,i__34410,vec__34556,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34541,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34243_SHARP_){
return (x * p1__34243_SHARP_);
});})(i__34540,i__34410,vec__34556,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34541,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34540,i__34410,vec__34556,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34541,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34244_SHARP_){
return (y * p1__34244_SHARP_);
});})(i__34540,i__34410,vec__34556,id__$1,ship,c__5478__auto____$1,size__5479__auto____$1,b__34541,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34734 = (i__34540 + (1));
i__34540 = G__34734;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34541),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34538(cljs.core.chunk_rest(s__34539__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34541),null);
}
} else {
var vec__34563 = cljs.core.first(s__34539__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34563,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34563,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34410,vec__34563,id__$1,ship,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34243_SHARP_){
return (x * p1__34243_SHARP_);
});})(i__34410,vec__34563,id__$1,ship,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34410,vec__34563,id__$1,ship,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34244_SHARP_){
return (y * p1__34244_SHARP_);
});})(i__34410,vec__34563,id__$1,ship,s__34539__$2,temp__5823__auto____$1,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34538(cljs.core.rest(s__34539__$2)));
}
} else {
return null;
}
break;
}
});})(i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
,null,null));
});})(i__34410,vec__34427,id,tribe,c__5478__auto__,size__5479__auto__,b__34411,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe));
})()))], null));

var G__34735 = (i__34410 + (1));
i__34410 = G__34735;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34411),worlds$helpers$scale$scale_world_$_iter__34408(cljs.core.chunk_rest(s__34409__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34411),null);
}
} else {
var vec__34599 = cljs.core.first(s__34409__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34599,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34599,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(tribe,new cljs.core.Keyword(null,"bases","bases",-1036892420),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34614(s__34615){
return (new cljs.core.LazySeq(null,(function (){
var s__34615__$1 = s__34615;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34615__$1);
if(temp__5823__auto____$1){
var s__34615__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34615__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34615__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34617 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34616 = (0);
while(true){
if((i__34616 < size__5479__auto__)){
var vec__34625 = cljs.core._nth(c__5478__auto__,i__34616);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34625,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34625,(1),null);
cljs.core.chunk_append(b__34617,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34616,vec__34625,id__$1,base,c__5478__auto__,size__5479__auto__,b__34617,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34241_SHARP_){
return (x * p1__34241_SHARP_);
});})(i__34616,vec__34625,id__$1,base,c__5478__auto__,size__5479__auto__,b__34617,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34616,vec__34625,id__$1,base,c__5478__auto__,size__5479__auto__,b__34617,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34242_SHARP_){
return (y * p1__34242_SHARP_);
});})(i__34616,vec__34625,id__$1,base,c__5478__auto__,size__5479__auto__,b__34617,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34757 = (i__34616 + (1));
i__34616 = G__34757;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34617),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34614(cljs.core.chunk_rest(s__34615__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34617),null);
}
} else {
var vec__34632 = cljs.core.first(s__34615__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34632,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34632,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34632,id__$1,base,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34241_SHARP_){
return (x * p1__34241_SHARP_);
});})(vec__34632,id__$1,base,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34632,id__$1,base,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34242_SHARP_){
return (y * p1__34242_SHARP_);
});})(vec__34632,id__$1,base,s__34615__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34614(cljs.core.rest(s__34615__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe));
})())),new cljs.core.Keyword(null,"ships","ships",-875113158),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,(function (){var iter__5480__auto__ = ((function (vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34644(s__34645){
return (new cljs.core.LazySeq(null,(function (){
var s__34645__$1 = s__34645;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__34645__$1);
if(temp__5823__auto____$1){
var s__34645__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__34645__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__34645__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__34647 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__34646 = (0);
while(true){
if((i__34646 < size__5479__auto__)){
var vec__34656 = cljs.core._nth(c__5478__auto__,i__34646);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34656,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34656,(1),null);
cljs.core.chunk_append(b__34647,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (i__34646,vec__34656,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34647,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34243_SHARP_){
return (x * p1__34243_SHARP_);
});})(i__34646,vec__34656,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34647,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (i__34646,vec__34656,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34647,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34244_SHARP_){
return (y * p1__34244_SHARP_);
});})(i__34646,vec__34656,id__$1,ship,c__5478__auto__,size__5479__auto__,b__34647,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null));

var G__34762 = (i__34646 + (1));
i__34646 = G__34762;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__34647),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34644(cljs.core.chunk_rest(s__34645__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__34647),null);
}
} else {
var vec__34662 = cljs.core.first(s__34645__$2);
var id__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34662,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__34662,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id__$1,cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),((function (vec__34662,id__$1,ship,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34243_SHARP_){
return (x * p1__34243_SHARP_);
});})(vec__34662,id__$1,ship,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"fs","fs",-2122926244),new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),((function (vec__34662,id__$1,ship,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y){
return (function (p1__34244_SHARP_){
return (y * p1__34244_SHARP_);
});})(vec__34662,id__$1,ship,s__34645__$2,temp__5823__auto____$1,vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
)], null),worlds$helpers$scale$scale_world_$_iter__34408_$_iter__34644(cljs.core.rest(s__34645__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(vec__34599,id,tribe,s__34409__$2,temp__5823__auto__,map__34246,map__34246__$1,x,y))
;
return iter__5480__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe));
})()))], null),worlds$helpers$scale$scale_world_$_iter__34408(cljs.core.rest(s__34409__$2)));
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

//# sourceMappingURL=worlds.helpers.scale.js.map
