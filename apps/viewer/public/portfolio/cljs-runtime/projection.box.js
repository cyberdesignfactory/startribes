goog.provide('projection.box');
projection.box.distance_from_to = (function projection$box$distance_from_to(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.sqrt(((dx * dx) + (dy * dy)));
});
projection.box.angle_to_pos = (function projection$box$angle_to_pos(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.atan2(dy,dx);
});
projection.box.pos_after_box = (function projection$box$pos_after_box(pos,box){
var x = new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos);
var y = new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos);
var dx = (x - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null)));
var dy = (y - cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null)));
var box_half_w = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"w","w",354169001)], null)) / (2));
var box_half_h = (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(box,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.Keyword(null,"h","h",1109658740)], null)) / (2));
if(((((((- box_half_w) < dx)) && ((dx < (0))))) && ((cljs.core.abs(dy) < cljs.core.abs(dx))))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(pos,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core._,(box_half_w + dx));
} else {
if(((((((0) < dx)) && ((dx < box_half_w)))) && ((cljs.core.abs(dy) < cljs.core.abs(dx))))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(pos,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core._PLUS_,(box_half_w - dx));
} else {
if(((((((- box_half_h) < dy)) && ((dy < (0))))) && ((cljs.core.abs(dx) < cljs.core.abs(dy))))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(pos,new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core._,(box_half_h + dy));
} else {
if(((((((0) < dy)) && ((dy < box_half_h)))) && ((cljs.core.abs(dx) < cljs.core.abs(dy))))){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(pos,new cljs.core.Keyword(null,"y","y",-1757859776),cljs.core._PLUS_,(box_half_h - dy));
} else {
return pos;

}
}
}
}
});

//# sourceMappingURL=projection.box.js.map
