goog.provide('components.pixi.geometry');
/**
 * Finds the intersection of a segment (p1 to p2) and a 2D box.
 * p1, p2: [x y]
 * box-min, box-max: [x y]
 */
components.pixi.geometry.intersect_segment_box = (function components$pixi$geometry$intersect_segment_box(p__47305,p__47306,p__47307,p__47308){
var vec__47310 = p__47305;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47310,(0),null);
var y1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47310,(1),null);
var p1 = vec__47310;
var vec__47313 = p__47306;
var x2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47313,(0),null);
var y2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47313,(1),null);
var p2 = vec__47313;
var vec__47316 = p__47307;
var xmin = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47316,(0),null);
var ymin = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47316,(1),null);
var vec__47319 = p__47308;
var xmax = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47319,(0),null);
var ymax = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47319,(1),null);
var dx = (x2 - x1);
var dy = (y2 - y1);
var ps = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(- dx),dx,(- dy),dy], null);
var qs = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(x1 - xmin),(xmax - x1),(y1 - ymin),(ymax - y1)], null);
var u1 = 0.0;
var u2 = 1.0;
var i = (0);
while(true){
if((i < (4))){
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ps,i);
var q = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(qs,i);
if((p === (0))){
if((q < (0))){
return null;
} else {
var G__47347 = u1;
var G__47348 = u2;
var G__47349 = (i + (1));
u1 = G__47347;
u2 = G__47348;
i = G__47349;
continue;
}
} else {
var r = (q / p);
if((p < (0))){
var next_u1 = (function (){var x__5087__auto__ = u1;
var y__5088__auto__ = r;
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
if((next_u1 > u2)){
return null;
} else {
var G__47350 = next_u1;
var G__47351 = u2;
var G__47352 = (i + (1));
u1 = G__47350;
u2 = G__47351;
i = G__47352;
continue;
}
} else {
var next_u2 = (function (){var x__5090__auto__ = u2;
var y__5091__auto__ = r;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
if((next_u2 < u1)){
return null;
} else {
var G__47353 = u1;
var G__47354 = next_u2;
var G__47355 = (i + (1));
u1 = G__47353;
u2 = G__47354;
i = G__47355;
continue;
}
}

}
} else {
var get_pt = ((function (u1,u2,i,dx,dy,ps,qs,vec__47310,x1,y1,p1,vec__47313,x2,y2,p2,vec__47316,xmin,ymin,vec__47319,xmax,ymax){
return (function (u){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(x1 + (u * dx)),(y1 + (u * dy))], null);
});})(u1,u2,i,dx,dy,ps,qs,vec__47310,x1,y1,p1,vec__47313,x2,y2,p2,vec__47316,xmin,ymin,vec__47319,xmax,ymax))
;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [get_pt(u1),get_pt(u2)], null);
}
break;
}
});
components.pixi.geometry.clip_pos_to_box = (function components$pixi$geometry$clip_pos_to_box(pos,box){
var box_min = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) - (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"w","w",354169001)], null)) / (2))),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) - (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"h","h",1109658740)], null)) / (2)))], null);
var box_max = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)) + (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"w","w",354169001)], null)) / (2))),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)) + (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"h","h",1109658740)], null)) / (2)))], null);
var clipped_pos_vector = cljs.core.second(components.pixi.geometry.intersect_segment_box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos)], null),box_min,box_max));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.first(clipped_pos_vector),new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core.second(clipped_pos_vector)], null);
});
components.pixi.geometry.rotate_pos_around_pos = (function components$pixi$geometry$rotate_pos_around_pos(pos,pivot_pos,rot){
var angle = ((rot * (2)) * Math.PI);
var c = Math.cos(angle);
var s = Math.sin(angle);
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pivot_pos));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pivot_pos));
var nx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pivot_pos) + ((dx * c) - (dy * s)));
var ny = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pivot_pos) + ((dx * s) + (dy * c)));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),nx,new cljs.core.Keyword(null,"y","y",-1757859776),ny], null);
});

//# sourceMappingURL=components.pixi.geometry.js.map
