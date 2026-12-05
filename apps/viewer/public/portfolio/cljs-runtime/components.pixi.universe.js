goog.provide('components.pixi.universe');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.universe.pixi_universe = (function components$pixi$universe$pixi_universe(p__47530){
var map__47532 = p__47530;
var map__47532__$1 = cljs.core.__destructure_map(map__47532);
var universe = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"universe","universe",2065646361));
var player_thrust = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"player-thrust","player-thrust",-1293141124));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__47532__$1,new cljs.core.Keyword(null,"height","height",1025178622),(600));
var player_rudder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"player-rudder","player-rudder",609363166));
var player_strafe = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"player-strafe","player-strafe",-1607648449));
var header_margin = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"header-margin","header-margin",-143133339));
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__47532__$1,new cljs.core.Keyword(null,"width","width",-384071477),(395));
var on_base_select = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"on-base-select","on-base-select",-1559427754));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var on_ship_select = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47532__$1,new cljs.core.Keyword(null,"on-ship-select","on-ship-select",1080628631));
var camera_scale = cljs.core.get.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.Keyword(null,"scale","scale",-230427353),0.16);
var nav_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null));
var ship_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var rotated_nav_pos = components.pixi.geometry.rotate_pos_around_pos(nav_pos,ship_pos,(- ship_rot));
var clipped_rotated_nav_pos = components.pixi.geometry.clip_pos_to_box(rotated_nav_pos,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),cljs.core.update.cljs$core$IFn$_invoke$arity$3(ship_pos,new cljs.core.Keyword(null,"y","y",-1757859776),(function (p1__47502_SHARP_){
return (p1__47502_SHARP_ + (8));
})),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(width / new cljs.core.Keyword(null,"scale","scale",-230427353).cljs$core$IFn$_invoke$arity$1(camera)),new cljs.core.Keyword(null,"h","h",1109658740),((height / new cljs.core.Keyword(null,"scale","scale",-230427353).cljs$core$IFn$_invoke$arity$1(camera)) - (16))], null)], null));
var nav_hint_pos = components.pixi.geometry.rotate_pos_around_pos(clipped_rotated_nav_pos,ship_pos,ship_rot);
var thrust_y = (height / 1.8);
var half_y = (thrust_y / 1.5);
var draw_thrust = (function (g){
g.clear();

g.beginFill((16755251));

var seq__47554 = cljs.core.seq(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(20),(width - (40))], null));
var chunk__47555 = null;
var count__47556 = (0);
var i__47557 = (0);
while(true){
if((i__47557 < count__47556)){
var x = chunk__47555.cljs$core$IIndexed$_nth$arity$2(null, i__47557);
if((player_thrust < 0.0)){
g.drawRect(x,thrust_y,(20),(player_thrust * (- half_y)));
} else {
}

if((player_thrust > 0.0)){
g.drawRect(x,(thrust_y - (cljs.core.abs(player_thrust) * half_y)),(20),(cljs.core.abs(player_thrust) * half_y));
} else {
}


var G__47698 = seq__47554;
var G__47699 = chunk__47555;
var G__47700 = count__47556;
var G__47701 = (i__47557 + (1));
seq__47554 = G__47698;
chunk__47555 = G__47699;
count__47556 = G__47700;
i__47557 = G__47701;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__47554);
if(temp__5823__auto__){
var seq__47554__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47554__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__47554__$1);
var G__47702 = cljs.core.chunk_rest(seq__47554__$1);
var G__47703 = c__5525__auto__;
var G__47704 = cljs.core.count(c__5525__auto__);
var G__47705 = (0);
seq__47554 = G__47702;
chunk__47555 = G__47703;
count__47556 = G__47704;
i__47557 = G__47705;
continue;
} else {
var x = cljs.core.first(seq__47554__$1);
if((player_thrust < 0.0)){
g.drawRect(x,thrust_y,(20),(player_thrust * (- half_y)));
} else {
}

if((player_thrust > 0.0)){
g.drawRect(x,(thrust_y - (cljs.core.abs(player_thrust) * half_y)),(20),(cljs.core.abs(player_thrust) * half_y));
} else {
}


var G__47707 = cljs.core.next(seq__47554__$1);
var G__47708 = null;
var G__47709 = (0);
var G__47710 = (0);
seq__47554 = G__47707;
chunk__47555 = G__47708;
count__47556 = G__47709;
i__47557 = G__47710;
continue;
}
} else {
return null;
}
}
break;
}
});
var x_middle = (width / (2));
var rudder_y = (header_margin + (20));
var half_w = ((width / (2)) - (20));
var draw_rudder = (function (g){
g.clear();

g.beginFill((16755251));

if((player_rudder < 0.0)){
g.drawRect((x_middle - (player_rudder * (- half_w))),rudder_y,(player_rudder * (- half_w)),(20));
} else {
}

if((player_rudder > 0.0)){
return g.drawRect(x_middle,rudder_y,(player_rudder * half_w),(20));
} else {
return null;
}
});
var strafe_y = (height - (40));
var draw_strafe = (function (g){
g.clear();

g.beginFill((16755251));

if((player_strafe < 0.0)){
g.drawRect((x_middle - (player_strafe * (- half_w))),strafe_y,(player_strafe * (- half_w)),(20));
} else {
}

if((player_strafe > 0.0)){
return g.drawRect(x_middle,strafe_y,(player_strafe * half_w),(20));
} else {
return null;
}
});
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Stage,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"width","width",-384071477),width,new cljs.core.Keyword(null,"height","height",1025178622),height,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, ["-webkit-user-select","none","user-select","none","-webkit-touch-callout","none"], null),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"background-color","background-color",570434026),(51)], null)], null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_thrust,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_rudder,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_strafe,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),(width / (2)),new cljs.core.Keyword(null,"y","y",-1757859776),(height / (2)),new cljs.core.Keyword(null,"rotation","rotation",-1728051644),(- (((2) * Math.PI) * cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null),0.0))),new cljs.core.Keyword(null,"scale","scale",-230427353),camera_scale], null),new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(- (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)))),new cljs.core.Keyword(null,"y","y",-1757859776),(- (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0))))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_terrain,new cljs.core.Keyword(null,"terrain","terrain",704966005).cljs$core$IFn$_invoke$arity$1(universe)], null),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__47576(s__47577){
return (new cljs.core.LazySeq(null,(function (){
var s__47577__$1 = s__47577;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47577__$1);
if(temp__5823__auto__){
var s__47577__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__47577__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47577__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47579 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47578 = (0);
while(true){
if((i__47578 < size__5479__auto__)){
var vec__47589 = cljs.core._nth(c__5478__auto__,i__47578);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47589,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47589,(1),null);
cljs.core.chunk_append(b__47579,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.nav_point.pixi_nav_point,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.Keyword(null,"key","key",-1516042587),id)], null));

var G__47717 = (i__47578 + (1));
i__47578 = G__47717;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47579),components$pixi$universe$pixi_universe_$_iter__47576(cljs.core.chunk_rest(s__47577__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47579),null);
}
} else {
var vec__47600 = cljs.core.first(s__47577__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47600,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47600,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.nav_point.pixi_nav_point,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.Keyword(null,"key","key",-1516042587),id)], null),components$pixi$universe$pixi_universe_$_iter__47576(cljs.core.rest(s__47577__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe));
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__47610(s__47611){
return (new cljs.core.LazySeq(null,(function (){
var s__47611__$1 = s__47611;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47611__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__47617 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47617,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47617,(1),null);
var iterys__5476__auto__ = ((function (s__47611__$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__47610_$_iter__47612(s__47613){
return (new cljs.core.LazySeq(null,((function (s__47611__$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__47613__$1 = s__47613;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__47613__$1);
if(temp__5823__auto____$1){
var s__47613__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__47613__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47613__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47615 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47614 = (0);
while(true){
if((i__47614 < size__5479__auto__)){
var vec__47620 = cljs.core._nth(c__5478__auto__,i__47614);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47620,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47620,(1),null);
cljs.core.chunk_append(b__47615,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.base.pixi_base,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (i__47614,s__47611__$1,vec__47620,id,base,c__5478__auto__,size__5479__auto__,b__47615,s__47613__$2,temp__5823__auto____$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_base_select.cljs$core$IFn$_invoke$arity$1 ? on_base_select.cljs$core$IFn$_invoke$arity$1(id) : on_base_select.call(null, id));
});})(i__47614,s__47611__$1,vec__47620,id,base,c__5478__auto__,size__5479__auto__,b__47615,s__47613__$2,temp__5823__auto____$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null));

var G__47720 = (i__47614 + (1));
i__47614 = G__47720;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47615),components$pixi$universe$pixi_universe_$_iter__47610_$_iter__47612(cljs.core.chunk_rest(s__47613__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47615),null);
}
} else {
var vec__47623 = cljs.core.first(s__47613__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47623,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47623,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.base.pixi_base,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (s__47611__$1,vec__47623,id,base,s__47613__$2,temp__5823__auto____$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_base_select.cljs$core$IFn$_invoke$arity$1 ? on_base_select.cljs$core$IFn$_invoke$arity$1(id) : on_base_select.call(null, id));
});})(s__47611__$1,vec__47623,id,base,s__47613__$2,temp__5823__auto____$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null),components$pixi$universe$pixi_universe_$_iter__47610_$_iter__47612(cljs.core.rest(s__47613__$2)));
}
} else {
return null;
}
break;
}
});})(s__47611__$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__47611__$1,vec__47617,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__47610(cljs.core.rest(s__47611__$1)));
} else {
var G__47721 = cljs.core.rest(s__47611__$1);
s__47611__$1 = G__47721;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__47629(s__47630){
return (new cljs.core.LazySeq(null,(function (){
var s__47630__$1 = s__47630;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47630__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__47635 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47635,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47635,(1),null);
var iterys__5476__auto__ = ((function (s__47630__$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__47629_$_iter__47631(s__47632){
return (new cljs.core.LazySeq(null,((function (s__47630__$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__47632__$1 = s__47632;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__47632__$1);
if(temp__5823__auto____$1){
var s__47632__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__47632__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47632__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47634 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47633 = (0);
while(true){
if((i__47633 < size__5479__auto__)){
var vec__47638 = cljs.core._nth(c__5478__auto__,i__47633);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47638,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47638,(1),null);
cljs.core.chunk_append(b__47634,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.ship.pixi_ship,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (i__47633,s__47630__$1,vec__47638,id,ship,c__5478__auto__,size__5479__auto__,b__47634,s__47632__$2,temp__5823__auto____$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_ship_select.cljs$core$IFn$_invoke$arity$1 ? on_ship_select.cljs$core$IFn$_invoke$arity$1(id) : on_ship_select.call(null, id));
});})(i__47633,s__47630__$1,vec__47638,id,ship,c__5478__auto__,size__5479__auto__,b__47634,s__47632__$2,temp__5823__auto____$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null));

var G__47726 = (i__47633 + (1));
i__47633 = G__47726;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47634),components$pixi$universe$pixi_universe_$_iter__47629_$_iter__47631(cljs.core.chunk_rest(s__47632__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47634),null);
}
} else {
var vec__47641 = cljs.core.first(s__47632__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47641,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47641,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.ship.pixi_ship,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (s__47630__$1,vec__47641,id,ship,s__47632__$2,temp__5823__auto____$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_ship_select.cljs$core$IFn$_invoke$arity$1 ? on_ship_select.cljs$core$IFn$_invoke$arity$1(id) : on_ship_select.call(null, id));
});})(s__47630__$1,vec__47641,id,ship,s__47632__$2,temp__5823__auto____$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null),components$pixi$universe$pixi_universe_$_iter__47629_$_iter__47631(cljs.core.rest(s__47632__$2)));
}
} else {
return null;
}
break;
}
});})(s__47630__$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__47630__$1,vec__47635,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__47629(cljs.core.rest(s__47630__$1)));
} else {
var G__47732 = cljs.core.rest(s__47630__$1);
s__47630__$1 = G__47732;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__47644(s__47645){
return (new cljs.core.LazySeq(null,(function (){
var s__47645__$1 = s__47645;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47645__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__47650 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47650,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47650,(1),null);
var iterys__5476__auto__ = ((function (s__47645__$1,vec__47650,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__47644_$_iter__47646(s__47647){
return (new cljs.core.LazySeq(null,((function (s__47645__$1,vec__47650,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__47647__$1 = s__47647;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__47647__$1);
if(temp__5823__auto____$1){
var s__47647__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__47647__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47647__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47649 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47648 = (0);
while(true){
if((i__47648 < size__5479__auto__)){
var vec__47658 = cljs.core._nth(c__5478__auto__,i__47648);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47658,(0),null);
var bullet = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47658,(1),null);
cljs.core.chunk_append(b__47649,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.bullet.pixi_bullet,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null));

var G__47733 = (i__47648 + (1));
i__47648 = G__47733;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47649),components$pixi$universe$pixi_universe_$_iter__47644_$_iter__47646(cljs.core.chunk_rest(s__47647__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47649),null);
}
} else {
var vec__47662 = cljs.core.first(s__47647__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47662,(0),null);
var bullet = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47662,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.bullet.pixi_bullet,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null),components$pixi$universe$pixi_universe_$_iter__47644_$_iter__47646(cljs.core.rest(s__47647__$2)));
}
} else {
return null;
}
break;
}
});})(s__47645__$1,vec__47650,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__47645__$1,vec__47650,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__47644(cljs.core.rest(s__47645__$1)));
} else {
var G__47734 = cljs.core.rest(s__47645__$1);
s__47645__$1 = G__47734;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"tribes","tribes",2033849150).cljs$core$IFn$_invoke$arity$1(universe));
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__47666(s__47667){
return (new cljs.core.LazySeq(null,(function (){
var s__47667__$1 = s__47667;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__47667__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__47672 = cljs.core.first(xs__6383__auto__);
var grade_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47672,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47672,(1),null);
var iterys__5476__auto__ = ((function (s__47667__$1,vec__47672,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__47666_$_iter__47668(s__47669){
return (new cljs.core.LazySeq(null,((function (s__47667__$1,vec__47672,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__47669__$1 = s__47669;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__47669__$1);
if(temp__5823__auto____$1){
var s__47669__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__47669__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__47669__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__47671 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__47670 = (0);
while(true){
if((i__47670 < size__5479__auto__)){
var vec__47684 = cljs.core._nth(c__5478__auto__,i__47670);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47684,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47684,(1),null);
cljs.core.chunk_append(b__47671,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.resource.pixi_resource,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null));

var G__47739 = (i__47670 + (1));
i__47670 = G__47739;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__47671),components$pixi$universe$pixi_universe_$_iter__47666_$_iter__47668(cljs.core.chunk_rest(s__47669__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__47671),null);
}
} else {
var vec__47689 = cljs.core.first(s__47669__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47689,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47689,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.resource.pixi_resource,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null),components$pixi$universe$pixi_universe_$_iter__47666_$_iter__47668(cljs.core.rest(s__47669__$2)));
}
} else {
return null;
}
break;
}
});})(s__47667__$1,vec__47672,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__47667__$1,vec__47672,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__47532,map__47532__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__47666(cljs.core.rest(s__47667__$1)));
} else {
var G__47740 = cljs.core.rest(s__47667__$1);
s__47667__$1 = G__47740;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"grades","grades",256841857).cljs$core$IFn$_invoke$arity$1(universe));
})(),(cljs.core.truth_(nav_pos)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.nav_hint.pixi_nav_hint,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"pos","pos",-864607220),nav_hint_pos,new cljs.core.Keyword(null,"rot","rot",757545242),ship_rot,new cljs.core.Keyword(null,"colour","colour",2137094554),(16777215),new cljs.core.Keyword(null,"inner-colour","inner-colour",250228360),(13421772)], null)], null):null)], null)], null)], null);
});

//# sourceMappingURL=components.pixi.universe.js.map
