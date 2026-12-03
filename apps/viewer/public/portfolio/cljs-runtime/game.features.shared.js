goog.provide('game.features.shared');
game.features.shared.distance_from_to = (function game$features$shared$distance_from_to(pos_1,pos_2){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos_1));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_2) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos_1));
return Math.sqrt(((dx * dx) + (dy * dy)));
});
game.features.shared.normalise_rotation = (function game$features$shared$normalise_rotation(rot){
return (cljs.core.mod((rot + 1000.5),1.0) - 0.5);
});
game.features.shared.rotation_delta_from_to = (function game$features$shared$rotation_delta_from_to(pos,rot,target_pos){
var dx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(target_pos) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(pos));
var dy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(target_pos) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(pos));
var angle = Math.atan2(dx,(- dy));
var rotation_to_position = (angle / ((2) * Math.PI));
var rotation_delta = (rotation_to_position - rot);
return game.features.shared.normalise_rotation(rotation_delta);
});

//# sourceMappingURL=game.features.shared.js.map
