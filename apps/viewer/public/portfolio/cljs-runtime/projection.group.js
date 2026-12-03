goog.provide('projection.group');
projection.group.pos_after_group = (function projection$group$pos_after_group(pos,group_props,group_elements){
var _BANG_pos = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(pos);
var seq__35036_35223 = cljs.core.seq(group_elements);
var chunk__35037_35224 = null;
var count__35038_35225 = (0);
var i__35039_35226 = (0);
while(true){
if((i__35039_35226 < count__35038_35225)){
var vec__35102_35227 = chunk__35037_35224.cljs$core$IIndexed$_nth$arity$2(null, i__35039_35226);
var seq__35103_35228 = cljs.core.seq(vec__35102_35227);
var first__35104_35229 = cljs.core.first(seq__35103_35228);
var seq__35103_35230__$1 = cljs.core.next(seq__35103_35228);
var type_35231 = first__35104_35229;
var first__35104_35232__$1 = cljs.core.first(seq__35103_35230__$1);
var seq__35103_35233__$2 = cljs.core.next(seq__35103_35230__$1);
var props_35234 = first__35104_35232__$1;
var inner_elements_35235 = seq__35103_35233__$2;
var obstacle_pos_with_group_35236 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_35234,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0))),new cljs.core.Keyword(null,"y","y",-1757859776),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_35234,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)))], null);
var new_obstacle_props_35237 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(props_35234,new cljs.core.Keyword(null,"pos","pos",-864607220),obstacle_pos_with_group_35236);
var G__35126_35238 = type_35231;
var G__35126_35239__$1 = (((G__35126_35238 instanceof cljs.core.Keyword))?G__35126_35238.fqn:null);
switch (G__35126_35239__$1) {
case "group":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_pos,projection.group.pos_after_group,props_35234,inner_elements_35235);

break;
case "circle":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.circle.pos_after_circle,new_obstacle_props_35237);

break;
case "box":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.box.pos_after_box,new_obstacle_props_35237);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35126_35239__$1)].join('')));

}


var G__35244 = seq__35036_35223;
var G__35245 = chunk__35037_35224;
var G__35246 = count__35038_35225;
var G__35247 = (i__35039_35226 + (1));
seq__35036_35223 = G__35244;
chunk__35037_35224 = G__35245;
count__35038_35225 = G__35246;
i__35039_35226 = G__35247;
continue;
} else {
var temp__5823__auto___35248 = cljs.core.seq(seq__35036_35223);
if(temp__5823__auto___35248){
var seq__35036_35249__$1 = temp__5823__auto___35248;
if(cljs.core.chunked_seq_QMARK_(seq__35036_35249__$1)){
var c__5525__auto___35250 = cljs.core.chunk_first(seq__35036_35249__$1);
var G__35251 = cljs.core.chunk_rest(seq__35036_35249__$1);
var G__35252 = c__5525__auto___35250;
var G__35253 = cljs.core.count(c__5525__auto___35250);
var G__35254 = (0);
seq__35036_35223 = G__35251;
chunk__35037_35224 = G__35252;
count__35038_35225 = G__35253;
i__35039_35226 = G__35254;
continue;
} else {
var vec__35140_35255 = cljs.core.first(seq__35036_35249__$1);
var seq__35141_35256 = cljs.core.seq(vec__35140_35255);
var first__35142_35257 = cljs.core.first(seq__35141_35256);
var seq__35141_35258__$1 = cljs.core.next(seq__35141_35256);
var type_35259 = first__35142_35257;
var first__35142_35260__$1 = cljs.core.first(seq__35141_35258__$1);
var seq__35141_35261__$2 = cljs.core.next(seq__35141_35258__$1);
var props_35262 = first__35142_35260__$1;
var inner_elements_35263 = seq__35141_35261__$2;
var obstacle_pos_with_group_35272 = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"x","x",2099068185),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_35262,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0))),new cljs.core.Keyword(null,"y","y",-1757859776),(cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(props_35262,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)) + cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(group_props,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0)))], null);
var new_obstacle_props_35273 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(props_35262,new cljs.core.Keyword(null,"pos","pos",-864607220),obstacle_pos_with_group_35272);
var G__35147_35285 = type_35259;
var G__35147_35286__$1 = (((G__35147_35285 instanceof cljs.core.Keyword))?G__35147_35285.fqn:null);
switch (G__35147_35286__$1) {
case "group":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(_BANG_pos,projection.group.pos_after_group,props_35262,inner_elements_35263);

break;
case "circle":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.circle.pos_after_circle,new_obstacle_props_35273);

break;
case "box":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(_BANG_pos,projection.box.pos_after_box,new_obstacle_props_35273);

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__35147_35286__$1)].join('')));

}


var G__35304 = cljs.core.next(seq__35036_35249__$1);
var G__35305 = null;
var G__35306 = (0);
var G__35307 = (0);
seq__35036_35223 = G__35304;
chunk__35037_35224 = G__35305;
count__35038_35225 = G__35306;
i__35039_35226 = G__35307;
continue;
}
} else {
}
}
break;
}

return cljs.core.deref(_BANG_pos);
});

//# sourceMappingURL=projection.group.js.map
