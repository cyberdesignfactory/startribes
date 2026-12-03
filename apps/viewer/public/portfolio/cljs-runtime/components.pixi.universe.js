goog.provide('components.pixi.universe');
var module$node_modules$$pixi$react$index=shadow.js.require("module$node_modules$$pixi$react$index", {});
components.pixi.universe.pixi_universe = (function components$pixi$universe$pixi_universe(p__33238){
var map__33239 = p__33238;
var map__33239__$1 = cljs.core.__destructure_map(map__33239);
var universe = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"universe","universe",2065646361));
var player_thrust = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"player-thrust","player-thrust",-1293141124));
var height = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__33239__$1,new cljs.core.Keyword(null,"height","height",1025178622),(600));
var player_rudder = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"player-rudder","player-rudder",609363166));
var player_strafe = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"player-strafe","player-strafe",-1607648449));
var header_margin = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"header-margin","header-margin",-143133339));
var width = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__33239__$1,new cljs.core.Keyword(null,"width","width",-384071477),(395));
var on_base_select = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"on-base-select","on-base-select",-1559427754));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var on_ship_select = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33239__$1,new cljs.core.Keyword(null,"on-ship-select","on-ship-select",1080628631));
var camera_scale = cljs.core.get.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.Keyword(null,"scale","scale",-230427353),0.16);
var nav_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"nav-pos","nav-pos",411346663)], null));
var ship_pos = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"pos","pos",-864607220)], null));
var ship_rot = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),new cljs.core.Keyword(null,"y","y",-1757859776),new cljs.core.Keyword(null,"ships","ships",-875113158),new cljs.core.Keyword(null,"y-1","y-1",-313806264),new cljs.core.Keyword(null,"rot","rot",757545242)], null));
var rotated_nav_pos = components.pixi.geometry.rotate_pos_around_pos(nav_pos,ship_pos,(- ship_rot));
var clipped_rotated_nav_pos = components.pixi.geometry.clip_pos_to_box(rotated_nav_pos,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pos","pos",-864607220),cljs.core.update.cljs$core$IFn$_invoke$arity$3(ship_pos,new cljs.core.Keyword(null,"y","y",-1757859776),(function (p1__33237_SHARP_){
return (p1__33237_SHARP_ + (8));
})),new cljs.core.Keyword(null,"size","size",1098693007),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),(width / new cljs.core.Keyword(null,"scale","scale",-230427353).cljs$core$IFn$_invoke$arity$1(camera)),new cljs.core.Keyword(null,"h","h",1109658740),((height / new cljs.core.Keyword(null,"scale","scale",-230427353).cljs$core$IFn$_invoke$arity$1(camera)) - (16))], null)], null));
var nav_hint_pos = components.pixi.geometry.rotate_pos_around_pos(clipped_rotated_nav_pos,ship_pos,ship_rot);
var thrust_y = (height / 1.8);
var half_y = (thrust_y / 1.5);
var draw_thrust = (function (g){
g.clear();

g.beginFill((16755251));

var seq__33240 = cljs.core.seq(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(20),(width - (40))], null));
var chunk__33241 = null;
var count__33242 = (0);
var i__33243 = (0);
while(true){
if((i__33243 < count__33242)){
var x = chunk__33241.cljs$core$IIndexed$_nth$arity$2(null, i__33243);
if((player_thrust < 0.0)){
g.drawRect(x,thrust_y,(20),(player_thrust * (- half_y)));
} else {
}

if((player_thrust > 0.0)){
g.drawRect(x,(thrust_y - (cljs.core.abs(player_thrust) * half_y)),(20),(cljs.core.abs(player_thrust) * half_y));
} else {
}


var G__33314 = seq__33240;
var G__33315 = chunk__33241;
var G__33316 = count__33242;
var G__33317 = (i__33243 + (1));
seq__33240 = G__33314;
chunk__33241 = G__33315;
count__33242 = G__33316;
i__33243 = G__33317;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__33240);
if(temp__5823__auto__){
var seq__33240__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33240__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33240__$1);
var G__33318 = cljs.core.chunk_rest(seq__33240__$1);
var G__33319 = c__5525__auto__;
var G__33320 = cljs.core.count(c__5525__auto__);
var G__33321 = (0);
seq__33240 = G__33318;
chunk__33241 = G__33319;
count__33242 = G__33320;
i__33243 = G__33321;
continue;
} else {
var x = cljs.core.first(seq__33240__$1);
if((player_thrust < 0.0)){
g.drawRect(x,thrust_y,(20),(player_thrust * (- half_y)));
} else {
}

if((player_thrust > 0.0)){
g.drawRect(x,(thrust_y - (cljs.core.abs(player_thrust) * half_y)),(20),(cljs.core.abs(player_thrust) * half_y));
} else {
}


var G__33322 = cljs.core.next(seq__33240__$1);
var G__33323 = null;
var G__33324 = (0);
var G__33325 = (0);
seq__33240 = G__33322;
chunk__33241 = G__33323;
count__33242 = G__33324;
i__33243 = G__33325;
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
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Stage,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"width","width",-384071477),width,new cljs.core.Keyword(null,"height","height",1025178622),height,new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, ["-webkit-user-select","none","user-select","none","-webkit-touch-callout","none"], null),new cljs.core.Keyword(null,"options","options",99638489),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"background-color","background-color",570434026),(51)], null)], null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_thrust,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_rudder,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),(((width < (800)))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Graphics,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"draw","draw",1358331674),draw_strafe,new cljs.core.Keyword(null,"alpha","alpha",-1574982441),0.24,new cljs.core.Keyword(null,"rotation","rotation",-1728051644),0.0], null)], null):null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"x","x",2099068185),(width / (2)),new cljs.core.Keyword(null,"y","y",-1757859776),(height / (2)),new cljs.core.Keyword(null,"rotation","rotation",-1728051644),(- (((2) * Math.PI) * cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rot","rot",757545242)], null),0.0))),new cljs.core.Keyword(null,"scale","scale",-230427353),camera_scale], null),new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,">",">",-555517146),module$node_modules$$pixi$react$index.Container,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(- (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)))),new cljs.core.Keyword(null,"y","y",-1757859776),(- (cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(camera,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0))))], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.terrain.pixi_terrain,new cljs.core.Keyword(null,"terrain","terrain",704966005).cljs$core$IFn$_invoke$arity$1(universe)], null),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__33244(s__33245){
return (new cljs.core.LazySeq(null,(function (){
var s__33245__$1 = s__33245;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33245__$1);
if(temp__5823__auto__){
var s__33245__$2 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(s__33245__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33245__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33247 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33246 = (0);
while(true){
if((i__33246 < size__5479__auto__)){
var vec__33248 = cljs.core._nth(c__5478__auto__,i__33246);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33248,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33248,(1),null);
cljs.core.chunk_append(b__33247,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.nav_point.pixi_nav_point,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.Keyword(null,"key","key",-1516042587),id)], null));

var G__33326 = (i__33246 + (1));
i__33246 = G__33326;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33247),components$pixi$universe$pixi_universe_$_iter__33244(cljs.core.chunk_rest(s__33245__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33247),null);
}
} else {
var vec__33251 = cljs.core.first(s__33245__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33251,(0),null);
var nav_point = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33251,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.nav_point.pixi_nav_point,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(nav_point,new cljs.core.Keyword(null,"key","key",-1516042587),id)], null),components$pixi$universe$pixi_universe_$_iter__33244(cljs.core.rest(s__33245__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"nav-points","nav-points",-1499822076).cljs$core$IFn$_invoke$arity$1(universe));
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__33254(s__33255){
return (new cljs.core.LazySeq(null,(function (){
var s__33255__$1 = s__33255;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33255__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__33260 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33260,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33260,(1),null);
var iterys__5476__auto__ = ((function (s__33255__$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__33254_$_iter__33256(s__33257){
return (new cljs.core.LazySeq(null,((function (s__33255__$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__33257__$1 = s__33257;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33257__$1);
if(temp__5823__auto____$1){
var s__33257__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33257__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33257__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33259 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33258 = (0);
while(true){
if((i__33258 < size__5479__auto__)){
var vec__33263 = cljs.core._nth(c__5478__auto__,i__33258);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33263,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33263,(1),null);
cljs.core.chunk_append(b__33259,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.base.pixi_base,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (i__33258,s__33255__$1,vec__33263,id,base,c__5478__auto__,size__5479__auto__,b__33259,s__33257__$2,temp__5823__auto____$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_base_select.cljs$core$IFn$_invoke$arity$1 ? on_base_select.cljs$core$IFn$_invoke$arity$1(id) : on_base_select.call(null, id));
});})(i__33258,s__33255__$1,vec__33263,id,base,c__5478__auto__,size__5479__auto__,b__33259,s__33257__$2,temp__5823__auto____$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null));

var G__33327 = (i__33258 + (1));
i__33258 = G__33327;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33259),components$pixi$universe$pixi_universe_$_iter__33254_$_iter__33256(cljs.core.chunk_rest(s__33257__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33259),null);
}
} else {
var vec__33266 = cljs.core.first(s__33257__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33266,(0),null);
var base = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33266,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.base.pixi_base,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(base,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (s__33255__$1,vec__33266,id,base,s__33257__$2,temp__5823__auto____$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_base_select.cljs$core$IFn$_invoke$arity$1 ? on_base_select.cljs$core$IFn$_invoke$arity$1(id) : on_base_select.call(null, id));
});})(s__33255__$1,vec__33266,id,base,s__33257__$2,temp__5823__auto____$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null),components$pixi$universe$pixi_universe_$_iter__33254_$_iter__33256(cljs.core.rest(s__33257__$2)));
}
} else {
return null;
}
break;
}
});})(s__33255__$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__33255__$1,vec__33260,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"bases","bases",-1036892420).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__33254(cljs.core.rest(s__33255__$1)));
} else {
var G__33328 = cljs.core.rest(s__33255__$1);
s__33255__$1 = G__33328;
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
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__33269(s__33270){
return (new cljs.core.LazySeq(null,(function (){
var s__33270__$1 = s__33270;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33270__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__33275 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33275,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33275,(1),null);
var iterys__5476__auto__ = ((function (s__33270__$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__33269_$_iter__33271(s__33272){
return (new cljs.core.LazySeq(null,((function (s__33270__$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__33272__$1 = s__33272;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33272__$1);
if(temp__5823__auto____$1){
var s__33272__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33272__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33272__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33274 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33273 = (0);
while(true){
if((i__33273 < size__5479__auto__)){
var vec__33278 = cljs.core._nth(c__5478__auto__,i__33273);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33278,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33278,(1),null);
cljs.core.chunk_append(b__33274,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.ship.pixi_ship,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (i__33273,s__33270__$1,vec__33278,id,ship,c__5478__auto__,size__5479__auto__,b__33274,s__33272__$2,temp__5823__auto____$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_ship_select.cljs$core$IFn$_invoke$arity$1 ? on_ship_select.cljs$core$IFn$_invoke$arity$1(id) : on_ship_select.call(null, id));
});})(i__33273,s__33270__$1,vec__33278,id,ship,c__5478__auto__,size__5479__auto__,b__33274,s__33272__$2,temp__5823__auto____$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null));

var G__33329 = (i__33273 + (1));
i__33273 = G__33329;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33274),components$pixi$universe$pixi_universe_$_iter__33269_$_iter__33271(cljs.core.chunk_rest(s__33272__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33274),null);
}
} else {
var vec__33281 = cljs.core.first(s__33272__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33281,(0),null);
var ship = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33281,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.ship.pixi_ship,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ship,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"grades","grades",256841857),cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"production","production",1781416239)], null)))),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null))),((function (s__33270__$1,vec__33281,id,ship,s__33272__$2,temp__5823__auto____$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
return (on_ship_select.cljs$core$IFn$_invoke$arity$1 ? on_ship_select.cljs$core$IFn$_invoke$arity$1(id) : on_ship_select.call(null, id));
});})(s__33270__$1,vec__33281,id,ship,s__33272__$2,temp__5823__auto____$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
], null),components$pixi$universe$pixi_universe_$_iter__33269_$_iter__33271(cljs.core.rest(s__33272__$2)));
}
} else {
return null;
}
break;
}
});})(s__33270__$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__33270__$1,vec__33275,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"ships","ships",-875113158).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__33269(cljs.core.rest(s__33270__$1)));
} else {
var G__33330 = cljs.core.rest(s__33270__$1);
s__33270__$1 = G__33330;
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
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__33284(s__33285){
return (new cljs.core.LazySeq(null,(function (){
var s__33285__$1 = s__33285;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33285__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__33290 = cljs.core.first(xs__6383__auto__);
var tribe_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33290,(0),null);
var tribe = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33290,(1),null);
var iterys__5476__auto__ = ((function (s__33285__$1,vec__33290,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__33284_$_iter__33286(s__33287){
return (new cljs.core.LazySeq(null,((function (s__33285__$1,vec__33290,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__33287__$1 = s__33287;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33287__$1);
if(temp__5823__auto____$1){
var s__33287__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33287__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33287__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33289 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33288 = (0);
while(true){
if((i__33288 < size__5479__auto__)){
var vec__33293 = cljs.core._nth(c__5478__auto__,i__33288);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33293,(0),null);
var bullet = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33293,(1),null);
cljs.core.chunk_append(b__33289,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.bullet.pixi_bullet,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null));

var G__33337 = (i__33288 + (1));
i__33288 = G__33337;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33289),components$pixi$universe$pixi_universe_$_iter__33284_$_iter__33286(cljs.core.chunk_rest(s__33287__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33289),null);
}
} else {
var vec__33296 = cljs.core.first(s__33287__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33296,(0),null);
var bullet = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33296,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.bullet.pixi_bullet,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(bullet,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tribes","tribes",2033849150),tribe_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null),components$pixi$universe$pixi_universe_$_iter__33284_$_iter__33286(cljs.core.rest(s__33287__$2)));
}
} else {
return null;
}
break;
}
});})(s__33285__$1,vec__33290,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__33285__$1,vec__33290,tribe_id,tribe,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"bullets","bullets",1734809024).cljs$core$IFn$_invoke$arity$1(tribe)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__33284(cljs.core.rest(s__33285__$1)));
} else {
var G__33341 = cljs.core.rest(s__33285__$1);
s__33285__$1 = G__33341;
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
})(),(function (){var iter__5480__auto__ = (function components$pixi$universe$pixi_universe_$_iter__33299(s__33300){
return (new cljs.core.LazySeq(null,(function (){
var s__33300__$1 = s__33300;
while(true){
var temp__5823__auto__ = cljs.core.seq(s__33300__$1);
if(temp__5823__auto__){
var xs__6383__auto__ = temp__5823__auto__;
var vec__33305 = cljs.core.first(xs__6383__auto__);
var grade_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33305,(0),null);
var grade = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33305,(1),null);
var iterys__5476__auto__ = ((function (s__33300__$1,vec__33305,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function components$pixi$universe$pixi_universe_$_iter__33299_$_iter__33301(s__33302){
return (new cljs.core.LazySeq(null,((function (s__33300__$1,vec__33305,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select){
return (function (){
var s__33302__$1 = s__33302;
while(true){
var temp__5823__auto____$1 = cljs.core.seq(s__33302__$1);
if(temp__5823__auto____$1){
var s__33302__$2 = temp__5823__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__33302__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__33302__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__33304 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__33303 = (0);
while(true){
if((i__33303 < size__5479__auto__)){
var vec__33308 = cljs.core._nth(c__5478__auto__,i__33303);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33308,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33308,(1),null);
cljs.core.chunk_append(b__33304,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.resource.pixi_resource,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null));

var G__33342 = (i__33303 + (1));
i__33303 = G__33342;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__33304),components$pixi$universe$pixi_universe_$_iter__33299_$_iter__33301(cljs.core.chunk_rest(s__33302__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__33304),null);
}
} else {
var vec__33311 = cljs.core.first(s__33302__$2);
var id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33311,(0),null);
var resource = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33311,(1),null);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [components.pixi.resource.pixi_resource,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(resource,new cljs.core.Keyword(null,"key","key",-1516042587),id),new cljs.core.Keyword(null,"colour","colour",2137094554),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(universe,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"grades","grades",256841857),grade_id,new cljs.core.Keyword(null,"colour","colour",2137094554)], null)))], null),components$pixi$universe$pixi_universe_$_iter__33299_$_iter__33301(cljs.core.rest(s__33302__$2)));
}
} else {
return null;
}
break;
}
});})(s__33300__$1,vec__33305,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
,null,null));
});})(s__33300__$1,vec__33305,grade_id,grade,xs__6383__auto__,temp__5823__auto__,camera_scale,nav_pos,ship_pos,ship_rot,rotated_nav_pos,clipped_rotated_nav_pos,nav_hint_pos,thrust_y,half_y,draw_thrust,x_middle,rudder_y,half_w,draw_rudder,strafe_y,draw_strafe,map__33239,map__33239__$1,universe,player_thrust,height,player_rudder,player_strafe,header_margin,width,on_base_select,camera,on_ship_select))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(new cljs.core.Keyword(null,"resources","resources",1632806811).cljs$core$IFn$_invoke$arity$1(grade)));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,components$pixi$universe$pixi_universe_$_iter__33299(cljs.core.rest(s__33300__$1)));
} else {
var G__33343 = cljs.core.rest(s__33300__$1);
s__33300__$1 = G__33343;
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
