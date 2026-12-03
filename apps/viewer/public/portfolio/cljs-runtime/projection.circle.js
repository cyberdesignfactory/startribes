goog.provide('projection.circle');
projection.circle.distance_from_to = (function projection$circle$distance_from_to(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.sqrt(((dx * dx) + (dy * dy)));
});
projection.circle.angle_to_pos = (function projection$circle$angle_to_pos(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.atan2(dy,dx);
});
projection.circle.pos_after_circle = (function projection$circle$pos_after_circle(pos,circle){
var angle_to_ship = projection.circle.angle_to_pos(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(circle),pos);
var distance_to_ship = projection.circle.distance_from_to(new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(circle),pos);
var radius = new cljs.core.Keyword(null,"radius","radius",-2073122258).cljs$core$IFn$_invoke$arity$1(circle);
if((distance_to_ship <= radius)){
var dx = ((radius - distance_to_ship) * Math.cos(angle_to_ship));
var dy = ((radius - distance_to_ship) * Math.sin(angle_to_ship));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos) + dx),new cljs.core.Keyword(null,"y","y",-1757859776),(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos) + dy)], null);
} else {
return pos;
}
});

//# sourceMappingURL=projection.circle.js.map
