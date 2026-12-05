goog.provide('portfolio.ui.actions');
/**
 * Takes a map and pairs of path value to assoc-in to the map. Makes `assoc-in`
 *   work like `assoc`, e.g.:
 * 
 *   ```clj
 *   (assoc-in* {}
 *           [:person :name] "Christian"
 *           [:person :language] "Clojure")
 *   ;;=>
 *   {:person {:name "Christian"
 *          :language "Clojure"}}
 *   ```
 */
portfolio.ui.actions.assoc_in_STAR_ = (function portfolio$ui$actions$assoc_in_STAR_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46428 = arguments.length;
var i__5727__auto___46429 = (0);
while(true){
if((i__5727__auto___46429 < len__5726__auto___46428)){
args__5732__auto__.push((arguments[i__5727__auto___46429]));

var G__46430 = (i__5727__auto___46429 + (1));
i__5727__auto___46429 = G__46430;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return portfolio.ui.actions.assoc_in_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(portfolio.ui.actions.assoc_in_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (m,args){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.mod(cljs.core.count(args),(2)))){
} else {
throw (new Error(["Assert failed: ","assoc-in* takes a map and pairs of path value","\n","(= 0 (mod (count args) 2))"].join('')));
}

if(cljs.core.every_QMARK_(cljs.core.vector_QMARK_,cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.first,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),args)))){
} else {
throw (new Error(["Assert failed: ","each path should be a vector","\n","(->> args (partition 2) (map first) (every? vector?))"].join('')));
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m__$1,p__46199){
var vec__46200 = p__46199;
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46200,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46200,(1),null);
return cljs.core.assoc_in(m__$1,path,v);
}),m,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),args));
}));

(portfolio.ui.actions.assoc_in_STAR_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.actions.assoc_in_STAR_.cljs$lang$applyTo = (function (seq46186){
var G__46187 = cljs.core.first(seq46186);
var seq46186__$1 = cljs.core.next(seq46186);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46187,seq46186__$1);
}));

/**
 * Takes a map and paths to dissoc from it. An example explains it best:
 * 
 *   ```clj
 *   (dissoc-in* {:person {:name "Christian"
 *                      :language "Clojure"}}
 *            [:person :language])
 *   ;;=>
 *   {:person {:name "Christian"}}
 *   ```
 * 
 *   Optionally pass additional paths.
 *   
 */
portfolio.ui.actions.dissoc_in_STAR_ = (function portfolio$ui$actions$dissoc_in_STAR_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46431 = arguments.length;
var i__5727__auto___46432 = (0);
while(true){
if((i__5727__auto___46432 < len__5726__auto___46431)){
args__5732__auto__.push((arguments[i__5727__auto___46432]));

var G__46433 = (i__5727__auto___46432 + (1));
i__5727__auto___46432 = G__46433;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return portfolio.ui.actions.dissoc_in_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(portfolio.ui.actions.dissoc_in_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (m,args){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m__$1,path){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((0),cljs.core.count(path))){
return m__$1;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(path))){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m__$1,cljs.core.first(path));
} else {
var vec__46214 = cljs.core.reverse(path);
var seq__46215 = cljs.core.seq(vec__46214);
var first__46216 = cljs.core.first(seq__46215);
var seq__46215__$1 = cljs.core.next(seq__46215);
var k = first__46216;
var ks = seq__46215__$1;
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(m__$1,cljs.core.reverse(ks),cljs.core.dissoc,k);

}
}
}),m,args);
}));

(portfolio.ui.actions.dissoc_in_STAR_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.actions.dissoc_in_STAR_.cljs$lang$applyTo = (function (seq46206){
var G__46207 = cljs.core.first(seq46206);
var seq46206__$1 = cljs.core.next(seq46206);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46207,seq46206__$1);
}));

portfolio.ui.actions.atom_QMARK_ = (function portfolio$ui$actions$atom_QMARK_(x){
if((!((x == null)))){
if((((x.cljs$lang$protocol_mask$partition1$ & (2))) || ((cljs.core.PROTOCOL_SENTINEL === x.cljs$core$IWatchable$)))){
return true;
} else {
if((!x.cljs$lang$protocol_mask$partition1$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.IWatchable,x);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.IWatchable,x);
}
});
portfolio.ui.actions.get_page_title = (function portfolio$ui$actions$get_page_title(state,p__46273){
var map__46274 = p__46273;
var map__46274__$1 = cljs.core.__destructure_map(map__46274);
var selection = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46274__$1,new cljs.core.Keyword(null,"selection","selection",975998651));
var document__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46274__$1,new cljs.core.Keyword(null,"document","document",-1329188687));
var suffix = (cljs.core.truth_(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(state))?[" - ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(state))].join(''):null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))){
var G__46275 = new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(selection);
var G__46275__$1 = (((G__46275 instanceof cljs.core.Keyword))?G__46275.fqn:null);
switch (G__46275__$1) {
case "scene":
return ["Scene: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))),suffix].join('');

break;
case "collection":
return ["Collection: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))),suffix].join('');

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__46275__$1)].join('')));

}
} else {
if(cljs.core.truth_(document__$1)){
return new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(document__$1);
} else {
return ["No scenes found",suffix].join('');

}
}
});
portfolio.ui.actions.go_to_location = (function portfolio$ui$actions$go_to_location(state,location){
var id = portfolio.ui.routes.get_id(new cljs.core.Keyword(null,"location","location",1815599388).cljs$core$IFn$_invoke$arity$1(state));
var current_scenes = portfolio.ui.collection.get_selected_scenes(state,id);
var selection = portfolio.ui.collection.get_selection(state,portfolio.ui.routes.get_id(location));
var layout = portfolio.ui.layout.get_view_layout(state,selection);
var lp = portfolio.ui.layout.get_layout_path(layout);
var expansions = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (path){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [path,true], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__46279_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,p1__46279_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.scene_browser.get_expanded_path,new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(selection)))], 0));
var document__$1 = (((id == null))?portfolio.ui.document.get_document(portfolio.ui.routes.get_document_id(location)):null);
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),(function (){var G__46282 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"location","location",1815599388)], null),location,portfolio.ui.layout.get_current_layout_path(),lp], null);
var G__46282__$1 = (((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,lp) == null))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__46282,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lp,layout], null)):G__46282);
if(cljs.core.seq(expansions)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__46282__$1,expansions);
} else {
return G__46282__$1;
}
})(),new cljs.core.Keyword(null,"fns","fns",1185138786),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__46283){
var map__46285 = p__46283;
var map__46285__$1 = cljs.core.__destructure_map(map__46285);
var on_unmount = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46285__$1,new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46285__$1,new cljs.core.Keyword(null,"params","params",710516235));
var id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46285__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46285__$1,new cljs.core.Keyword(null,"title","title",636505583));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (){var or__5002__auto__ = id__$1;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),on_unmount,params], null);
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),current_scenes)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__46286){
var map__46287 = p__46286;
var map__46287__$1 = cljs.core.__destructure_map(map__46287);
var on_mount = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46287__$1,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46287__$1,new cljs.core.Keyword(null,"params","params",710516235));
var id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46287__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46287__$1,new cljs.core.Keyword(null,"title","title",636505583));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),(function (){var or__5002__auto__ = id__$1;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),on_mount,params], null);
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840),new cljs.core.Keyword(null,"scenes","scenes",-425219404).cljs$core$IFn$_invoke$arity$1(selection)))),new cljs.core.Keyword(null,"release","release",-1534371381),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.scene.get_scene_atoms,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([current_scenes], 0)),new cljs.core.Keyword(null,"subscribe","subscribe",416253756),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(portfolio.ui.scene.get_scene_atoms,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"scenes","scenes",-425219404).cljs$core$IFn$_invoke$arity$1(selection)], 0)),new cljs.core.Keyword(null,"set-page-title","set-page-title",-1142382407),portfolio.ui.actions.get_page_title(state,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"selection","selection",975998651),selection,new cljs.core.Keyword(null,"document","document",-1329188687),document__$1], null)),new cljs.core.Keyword(null,"update-window-location","update-window-location",770004291),portfolio.ui.routes.get_url.cljs$core$IFn$_invoke$arity$1(location)], null);
});
portfolio.ui.actions.remove_scene_param = (function portfolio$ui$actions$remove_scene_param(var_args){
var G__46290 = arguments.length;
switch (G__46290) {
case 2:
return portfolio.ui.actions.remove_scene_param.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return portfolio.ui.actions.remove_scene_param.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(portfolio.ui.actions.remove_scene_param.cljs$core$IFn$_invoke$arity$2 = (function (state,scene_id){
var param = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),scene_id,new cljs.core.Keyword(null,"param","param",2013631823)], null));
if(cljs.core.map_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867)], null)], null)], null)], null);
} else {
if(portfolio.ui.actions.atom_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reset","reset",-800929946),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [param,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197)], null))], null),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197)], null)], null)], null)], null);
} else {
return null;
}
}
}));

(portfolio.ui.actions.remove_scene_param.cljs$core$IFn$_invoke$arity$3 = (function (state,scene_id,k){
var param = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),scene_id,new cljs.core.Keyword(null,"param","param",2013631823)], null));
if(cljs.core.map_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867),k], null)], null)], null)], null);
} else {
if(portfolio.ui.actions.atom_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"swap","swap",228675637),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [param,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [k], null),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null))], null),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867),k], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null)], null)], null)], null);
} else {
return null;
}
}
}));

(portfolio.ui.actions.remove_scene_param.cljs$lang$maxFixedArity = 3);

portfolio.ui.actions.set_scene_param = (function portfolio$ui$actions$set_scene_param(var_args){
var G__46293 = arguments.length;
switch (G__46293) {
case 3:
return portfolio.ui.actions.set_scene_param.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return portfolio.ui.actions.set_scene_param.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(portfolio.ui.actions.set_scene_param.cljs$core$IFn$_invoke$arity$3 = (function (state,scene_id,v){
var param = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),scene_id,new cljs.core.Keyword(null,"param","param",2013631823)], null));
if(cljs.core.map_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867)], null),v], null)], null)], null);
} else {
if(portfolio.ui.actions.atom_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"reset","reset",-800929946),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [param,v], null),new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867)], null),v], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197)], null),cljs.core.deref(param)], null)], null)], null);
} else {
return null;
}
}
}));

(portfolio.ui.actions.set_scene_param.cljs$core$IFn$_invoke$arity$4 = (function (state,scene_id,k,v){
var param = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scenes","scenes",-425219404),scene_id,new cljs.core.Keyword(null,"param","param",2013631823)], null));
if(cljs.core.map_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"actions","actions",-812656882),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867),k], null),v], null)], null)], null);
} else {
if(portfolio.ui.actions.atom_QMARK_(param)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"swap","swap",228675637),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [param,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [k], null),v], null),new cljs.core.Keyword(null,"actions","actions",-812656882),(function (){var G__46294 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867),k], null),v], null)], null);
if(cljs.core.not(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null)))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__46294,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null),(function (){var G__46295 = cljs.core.deref(param);
return (k.cljs$core$IFn$_invoke$arity$1 ? k.cljs$core$IFn$_invoke$arity$1(G__46295) : k.call(null, G__46295));
})()], null)], null));
} else {
return G__46294;
}
})()], null);
} else {
return null;
}
}
}));

(portfolio.ui.actions.set_scene_param.cljs$lang$maxFixedArity = 4);

portfolio.ui.actions.search = (function portfolio$ui$actions$search(p__46296,q){
var map__46297 = p__46296;
var map__46297__$1 = cljs.core.__destructure_map(map__46297);
var index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46297__$1,new cljs.core.Keyword(null,"index","index",-1531685915));
if(cljs.core.truth_(index)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("search","suggestions","search/suggestions",-1296554258)], null),portfolio.ui.search.protocols.query(index,q)], null)], null);
} else {
return null;
}
});
portfolio.ui.actions.process_action_result_BANG_ = (function portfolio$ui$actions$process_action_result_BANG_(app,res){
var log = (cljs.core.truth_(new cljs.core.Keyword(null,"log?","log?",-366002723).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app)))?cljs.core.println:(function() { 
var G__46437__delegate = function (_args){
return null;
};
var G__46437 = function (var_args){
var _args = null;
if (arguments.length > 0) {
var G__46438__i = 0, G__46438__a = new Array(arguments.length -  0);
while (G__46438__i < G__46438__a.length) {G__46438__a[G__46438__i] = arguments[G__46438__i + 0]; ++G__46438__i;}
  _args = new cljs.core.IndexedSeq(G__46438__a,0,null);
} 
return G__46437__delegate.call(this,_args);};
G__46437.cljs$lang$maxFixedArity = 0;
G__46437.cljs$lang$applyTo = (function (arglist__46439){
var _args = cljs.core.seq(arglist__46439);
return G__46437__delegate(_args);
});
G__46437.cljs$core$IFn$_invoke$arity$variadic = G__46437__delegate;
return G__46437;
})()
);
var seq__46298_46440 = cljs.core.seq(new cljs.core.Keyword(null,"release","release",-1534371381).cljs$core$IFn$_invoke$arity$1(res));
var chunk__46299_46441 = null;
var count__46300_46442 = (0);
var i__46301_46443 = (0);
while(true){
if((i__46301_46443 < count__46300_46442)){
var ref_46444 = chunk__46299_46441.cljs$core$IIndexed$_nth$arity$2(null, i__46301_46443);
var G__46308_46445 = "Stop watching atom";
var G__46309_46446 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_46444], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46308_46445,G__46309_46446) : log.call(null, G__46308_46445,G__46309_46446));

cljs.core.remove_watch(ref_46444,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875));


var G__46447 = seq__46298_46440;
var G__46448 = chunk__46299_46441;
var G__46449 = count__46300_46442;
var G__46450 = (i__46301_46443 + (1));
seq__46298_46440 = G__46447;
chunk__46299_46441 = G__46448;
count__46300_46442 = G__46449;
i__46301_46443 = G__46450;
continue;
} else {
var temp__5823__auto___46451 = cljs.core.seq(seq__46298_46440);
if(temp__5823__auto___46451){
var seq__46298_46452__$1 = temp__5823__auto___46451;
if(cljs.core.chunked_seq_QMARK_(seq__46298_46452__$1)){
var c__5525__auto___46453 = cljs.core.chunk_first(seq__46298_46452__$1);
var G__46454 = cljs.core.chunk_rest(seq__46298_46452__$1);
var G__46455 = c__5525__auto___46453;
var G__46456 = cljs.core.count(c__5525__auto___46453);
var G__46457 = (0);
seq__46298_46440 = G__46454;
chunk__46299_46441 = G__46455;
count__46300_46442 = G__46456;
i__46301_46443 = G__46457;
continue;
} else {
var ref_46458 = cljs.core.first(seq__46298_46452__$1);
var G__46314_46459 = "Stop watching atom";
var G__46315_46460 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_46458], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46314_46459,G__46315_46460) : log.call(null, G__46314_46459,G__46315_46460));

cljs.core.remove_watch(ref_46458,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875));


var G__46461 = cljs.core.next(seq__46298_46452__$1);
var G__46462 = null;
var G__46463 = (0);
var G__46464 = (0);
seq__46298_46440 = G__46461;
chunk__46299_46441 = G__46462;
count__46300_46442 = G__46463;
i__46301_46443 = G__46464;
continue;
}
} else {
}
}
break;
}

var seq__46316_46465 = cljs.core.seq(new cljs.core.Keyword(null,"fns","fns",1185138786).cljs$core$IFn$_invoke$arity$1(res));
var chunk__46317_46466 = null;
var count__46318_46467 = (0);
var i__46319_46468 = (0);
while(true){
if((i__46319_46468 < count__46318_46467)){
var vec__46338_46469 = chunk__46317_46466.cljs$core$IIndexed$_nth$arity$2(null, i__46319_46468);
var seq__46339_46470 = cljs.core.seq(vec__46338_46469);
var first__46340_46471 = cljs.core.first(seq__46339_46470);
var seq__46339_46472__$1 = cljs.core.next(seq__46339_46470);
var k_46473 = first__46340_46471;
var first__46340_46474__$1 = cljs.core.first(seq__46339_46472__$1);
var seq__46339_46475__$2 = cljs.core.next(seq__46339_46472__$1);
var t_46476 = first__46340_46474__$1;
var first__46340_46477__$2 = cljs.core.first(seq__46339_46475__$2);
var seq__46339_46478__$3 = cljs.core.next(seq__46339_46475__$2);
var f_46479 = first__46340_46477__$2;
var args_46480 = seq__46339_46478__$3;
try{var G__46348_46481 = ["Calling ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_46473)," on ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_46476)," with"].join('');
var G__46349_46482 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([args_46480], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46348_46481,G__46349_46482) : log.call(null, G__46348_46481,G__46349_46482));

cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f_46479,args_46480);
}catch (e46345){var e_46484 = e46345;
var G__46346_46485 = app;
var G__46347_46486 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"exception","exception",-335277064),e_46484,new cljs.core.Keyword(null,"cause","cause",231901252),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_46473)," on ",cljs.core.name(t_46476)," threw exception"].join(''),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.seq(args_46480))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"arguments",new cljs.core.Keyword(null,"data","data",-232669377),args_46480], null):null)], null)], null)], null);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(G__46346_46485,G__46347_46486) : portfolio.ui.actions.execute_action_BANG_.call(null, G__46346_46485,G__46347_46486));
}

var G__46488 = seq__46316_46465;
var G__46489 = chunk__46317_46466;
var G__46490 = count__46318_46467;
var G__46491 = (i__46319_46468 + (1));
seq__46316_46465 = G__46488;
chunk__46317_46466 = G__46489;
count__46318_46467 = G__46490;
i__46319_46468 = G__46491;
continue;
} else {
var temp__5823__auto___46493 = cljs.core.seq(seq__46316_46465);
if(temp__5823__auto___46493){
var seq__46316_46494__$1 = temp__5823__auto___46493;
if(cljs.core.chunked_seq_QMARK_(seq__46316_46494__$1)){
var c__5525__auto___46495 = cljs.core.chunk_first(seq__46316_46494__$1);
var G__46496 = cljs.core.chunk_rest(seq__46316_46494__$1);
var G__46497 = c__5525__auto___46495;
var G__46498 = cljs.core.count(c__5525__auto___46495);
var G__46499 = (0);
seq__46316_46465 = G__46496;
chunk__46317_46466 = G__46497;
count__46318_46467 = G__46498;
i__46319_46468 = G__46499;
continue;
} else {
var vec__46351_46501 = cljs.core.first(seq__46316_46494__$1);
var seq__46352_46502 = cljs.core.seq(vec__46351_46501);
var first__46353_46503 = cljs.core.first(seq__46352_46502);
var seq__46352_46504__$1 = cljs.core.next(seq__46352_46502);
var k_46505 = first__46353_46503;
var first__46353_46506__$1 = cljs.core.first(seq__46352_46504__$1);
var seq__46352_46507__$2 = cljs.core.next(seq__46352_46504__$1);
var t_46508 = first__46353_46506__$1;
var first__46353_46509__$2 = cljs.core.first(seq__46352_46507__$2);
var seq__46352_46510__$3 = cljs.core.next(seq__46352_46507__$2);
var f_46511 = first__46353_46509__$2;
var args_46512 = seq__46352_46510__$3;
try{var G__46357_46516 = ["Calling ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_46505)," on ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_46508)," with"].join('');
var G__46358_46517 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([args_46512], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46357_46516,G__46358_46517) : log.call(null, G__46357_46516,G__46358_46517));

cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f_46511,args_46512);
}catch (e46354){var e_46523 = e46354;
var G__46355_46525 = app;
var G__46356_46526 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"exception","exception",-335277064),e_46523,new cljs.core.Keyword(null,"cause","cause",231901252),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_46505)," on ",cljs.core.name(t_46508)," threw exception"].join(''),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.seq(args_46512))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"arguments",new cljs.core.Keyword(null,"data","data",-232669377),args_46512], null):null)], null)], null)], null);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(G__46355_46525,G__46356_46526) : portfolio.ui.actions.execute_action_BANG_.call(null, G__46355_46525,G__46356_46526));
}

var G__46528 = cljs.core.next(seq__46316_46494__$1);
var G__46529 = null;
var G__46530 = (0);
var G__46531 = (0);
seq__46316_46465 = G__46528;
chunk__46317_46466 = G__46529;
count__46318_46467 = G__46530;
i__46319_46468 = G__46531;
continue;
}
} else {
}
}
break;
}

var seq__46359_46532 = cljs.core.seq(new cljs.core.Keyword(null,"subscribe","subscribe",416253756).cljs$core$IFn$_invoke$arity$1(res));
var chunk__46360_46533 = null;
var count__46361_46534 = (0);
var i__46362_46535 = (0);
while(true){
if((i__46362_46535 < count__46361_46534)){
var ref_46536 = chunk__46360_46533.cljs$core$IIndexed$_nth$arity$2(null, i__46362_46535);
var G__46367_46537 = "Start watching atom";
var G__46368_46538 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_46536], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46367_46537,G__46368_46538) : log.call(null, G__46367_46537,G__46368_46538));

cljs.core.add_watch(ref_46536,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875),((function (seq__46359_46532,chunk__46360_46533,count__46361_46534,i__46362_46535,ref_46536,log){
return (function (_,___$1,___$2,___$3){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.update,new cljs.core.Keyword(null,"heartbeat","heartbeat",-1141780952),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));
});})(seq__46359_46532,chunk__46360_46533,count__46361_46534,i__46362_46535,ref_46536,log))
);


var G__46540 = seq__46359_46532;
var G__46541 = chunk__46360_46533;
var G__46542 = count__46361_46534;
var G__46543 = (i__46362_46535 + (1));
seq__46359_46532 = G__46540;
chunk__46360_46533 = G__46541;
count__46361_46534 = G__46542;
i__46362_46535 = G__46543;
continue;
} else {
var temp__5823__auto___46544 = cljs.core.seq(seq__46359_46532);
if(temp__5823__auto___46544){
var seq__46359_46545__$1 = temp__5823__auto___46544;
if(cljs.core.chunked_seq_QMARK_(seq__46359_46545__$1)){
var c__5525__auto___46546 = cljs.core.chunk_first(seq__46359_46545__$1);
var G__46547 = cljs.core.chunk_rest(seq__46359_46545__$1);
var G__46548 = c__5525__auto___46546;
var G__46549 = cljs.core.count(c__5525__auto___46546);
var G__46550 = (0);
seq__46359_46532 = G__46547;
chunk__46360_46533 = G__46548;
count__46361_46534 = G__46549;
i__46362_46535 = G__46550;
continue;
} else {
var ref_46551 = cljs.core.first(seq__46359_46545__$1);
var G__46369_46552 = "Start watching atom";
var G__46370_46553 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_46551], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46369_46552,G__46370_46553) : log.call(null, G__46369_46552,G__46370_46553));

cljs.core.add_watch(ref_46551,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875),((function (seq__46359_46532,chunk__46360_46533,count__46361_46534,i__46362_46535,ref_46551,seq__46359_46545__$1,temp__5823__auto___46544,log){
return (function (_,___$1,___$2,___$3){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.update,new cljs.core.Keyword(null,"heartbeat","heartbeat",-1141780952),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));
});})(seq__46359_46532,chunk__46360_46533,count__46361_46534,i__46362_46535,ref_46551,seq__46359_46545__$1,temp__5823__auto___46544,log))
);


var G__46554 = cljs.core.next(seq__46359_46545__$1);
var G__46555 = null;
var G__46556 = (0);
var G__46557 = (0);
seq__46359_46532 = G__46554;
chunk__46360_46533 = G__46555;
count__46361_46534 = G__46556;
i__46362_46535 = G__46557;
continue;
}
} else {
}
}
break;
}

var temp__5823__auto___46558 = new cljs.core.Keyword(null,"update-window-location","update-window-location",770004291).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46558)){
var url_46559 = temp__5823__auto___46558;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(url_46559,portfolio.ui.routes.get_current_url())){
} else {
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2("Updating browser URL to",url_46559) : log.call(null, "Updating browser URL to",url_46559));

history.pushState(false,false,url_46559);
}

requestAnimationFrame((function (){
var temp__5823__auto____$1 = (function (){var G__46371 = location.hash;
var G__46371__$1 = (((G__46371 == null))?null:cljs.core.subs.cljs$core$IFn$_invoke$arity$2(G__46371,(1)));
var G__46371__$2 = (((G__46371__$1 == null))?null:cljs.core.not_empty(G__46371__$1));
if((G__46371__$2 == null)){
return null;
} else {
return document.getElementById(G__46371__$2);
}
})();
if(cljs.core.truth_(temp__5823__auto____$1)){
var el = temp__5823__auto____$1;
return el.scrollIntoView();
} else {
return null;
}
}));
} else {
}

var temp__5823__auto___46560 = new cljs.core.Keyword(null,"set-page-title","set-page-title",-1142382407).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46560)){
var title_46561 = temp__5823__auto___46560;
var G__46372_46562 = ["Set page title to '",cljs.core.str.cljs$core$IFn$_invoke$arity$1(title_46561),"'"].join('');
(log.cljs$core$IFn$_invoke$arity$1 ? log.cljs$core$IFn$_invoke$arity$1(G__46372_46562) : log.call(null, G__46372_46562));

(document.title = title_46561);
} else {
}

if(cljs.core.truth_((function (){var or__5002__auto__ = new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res);
}
})())){
if(cljs.core.truth_(new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res))){
var G__46373_46563 = ":assoc-in";
var G__46374_46564 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res)], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46373_46563,G__46374_46564) : log.call(null, G__46373_46563,G__46374_46564));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res))){
var G__46375_46565 = ":dissoc-in";
var G__46376_46566 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res)], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__46375_46565,G__46376_46566) : log.call(null, G__46375_46565,G__46376_46566));
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app,(function (state){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.assoc_in_STAR_,cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.dissoc_in_STAR_,state,new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res)),new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res));
}));
} else {
}

var seq__46377_46567 = cljs.core.seq(new cljs.core.Keyword(null,"actions","actions",-812656882).cljs$core$IFn$_invoke$arity$1(res));
var chunk__46378_46568 = null;
var count__46379_46569 = (0);
var i__46380_46570 = (0);
while(true){
if((i__46380_46570 < count__46379_46569)){
var action_46571 = chunk__46378_46568.cljs$core$IIndexed$_nth$arity$2(null, i__46380_46570);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(app,action_46571) : portfolio.ui.actions.execute_action_BANG_.call(null, app,action_46571));


var G__46573 = seq__46377_46567;
var G__46574 = chunk__46378_46568;
var G__46575 = count__46379_46569;
var G__46576 = (i__46380_46570 + (1));
seq__46377_46567 = G__46573;
chunk__46378_46568 = G__46574;
count__46379_46569 = G__46575;
i__46380_46570 = G__46576;
continue;
} else {
var temp__5823__auto___46577 = cljs.core.seq(seq__46377_46567);
if(temp__5823__auto___46577){
var seq__46377_46578__$1 = temp__5823__auto___46577;
if(cljs.core.chunked_seq_QMARK_(seq__46377_46578__$1)){
var c__5525__auto___46579 = cljs.core.chunk_first(seq__46377_46578__$1);
var G__46580 = cljs.core.chunk_rest(seq__46377_46578__$1);
var G__46581 = c__5525__auto___46579;
var G__46582 = cljs.core.count(c__5525__auto___46579);
var G__46583 = (0);
seq__46377_46567 = G__46580;
chunk__46378_46568 = G__46581;
count__46379_46569 = G__46582;
i__46380_46570 = G__46583;
continue;
} else {
var action_46584 = cljs.core.first(seq__46377_46578__$1);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(app,action_46584) : portfolio.ui.actions.execute_action_BANG_.call(null, app,action_46584));


var G__46585 = cljs.core.next(seq__46377_46578__$1);
var G__46586 = null;
var G__46587 = (0);
var G__46588 = (0);
seq__46377_46567 = G__46585;
chunk__46378_46568 = G__46586;
count__46379_46569 = G__46587;
i__46380_46570 = G__46588;
continue;
}
} else {
}
}
break;
}

var temp__5823__auto___46589 = new cljs.core.Keyword(null,"swap","swap",228675637).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46589)){
var vec__46381_46590 = temp__5823__auto___46589;
var ref_46591 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46381_46590,(0),null);
var path_46592 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46381_46590,(1),null);
var v_46593 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46381_46590,(2),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(ref_46591,cljs.core.assoc_in,path_46592,v_46593);
} else {
}

var temp__5823__auto___46594 = new cljs.core.Keyword(null,"reset","reset",-800929946).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46594)){
var vec__46384_46595 = temp__5823__auto___46594;
var ref_46596 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46384_46595,(0),null);
var v_46597 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46384_46595,(1),null);
cljs.core.reset_BANG_(ref_46596,v_46597);
} else {
}

var temp__5823__auto___46598 = new cljs.core.Keyword(null,"load-css-files","load-css-files",-1144872475).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46598)){
var paths_46599 = temp__5823__auto___46598;
portfolio.ui.css.load_css_files(paths_46599);
} else {
}

var temp__5823__auto__ = new cljs.core.Keyword(null,"replace-css-files","replace-css-files",1438305968).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto__)){
var paths = temp__5823__auto__;
return portfolio.ui.css.replace_loaded_css_files(paths);
} else {
return null;
}
});
portfolio.ui.actions.save_in_local_storage = (function portfolio$ui$actions$save_in_local_storage(k,v){
return localStorage.setItem(cljs.core.str.cljs$core$IFn$_invoke$arity$1(k),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([v], 0)));
});
portfolio.ui.actions.execute_action_BANG_ = (function portfolio$ui$actions$execute_action_BANG_(app,action){
if(cljs.core.truth_(new cljs.core.Keyword(null,"log?","log?",-366002723).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app)))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["execute-action!",action], 0));
} else {
}

portfolio.ui.actions.process_action_result_BANG_(app,(function (){var G__46387 = cljs.core.first(action);
var G__46387__$1 = (((G__46387 instanceof cljs.core.Keyword))?G__46387.fqn:null);
switch (G__46387__$1) {
case "assoc-in":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),cljs.core.rest(action)], null);

break;
case "dissoc-in":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),cljs.core.rest(action)], null);

break;
case "fn/call":
var vec__46388 = cljs.core.rest(action);
var seq__46389 = cljs.core.seq(vec__46388);
var first__46390 = cljs.core.first(seq__46389);
var seq__46389__$1 = cljs.core.next(seq__46389);
var fn = first__46390;
var args = seq__46389__$1;
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(fn,args);

break;
case "go-to-location":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.go_to_location,cljs.core.deref(app),cljs.core.rest(action));

break;
case "go-to-current-location":
return portfolio.ui.actions.go_to_location(cljs.core.deref(app),portfolio.ui.routes.get_current_location());

break;
case "set-css-files":
var vec__46391 = cljs.core.rest(action);
var paths = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46391,(0),null);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"css-paths","css-paths",582305563)], null),paths], null),new cljs.core.Keyword(null,"load-css-files","load-css-files",-1144872475),paths,new cljs.core.Keyword(null,"replace-css-files","replace-css-files",1438305968),paths], null);

break;
case "remove-scene-param":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.remove_scene_param,cljs.core.deref(app),cljs.core.rest(action));

break;
case "save-in-local-storage":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(portfolio.ui.actions.save_in_local_storage,cljs.core.rest(action));

break;
case "set-scene-param":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.set_scene_param,cljs.core.deref(app),cljs.core.rest(action));

break;
case "search":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.search,cljs.core.deref(app),cljs.core.rest(action));

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__46387__$1)].join('')));

}
})());

return app;
});
portfolio.ui.actions.available_actions = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 10, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177),null,new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),null,new cljs.core.Keyword(null,"remove-scene-param","remove-scene-param",-1304315187),null,new cljs.core.Keyword(null,"search","search",1564939822),null,new cljs.core.Keyword(null,"go-to-current-location","go-to-current-location",1620881583),null,new cljs.core.Keyword(null,"set-scene-param","set-scene-param",234226032),null,new cljs.core.Keyword(null,"save-in-local-storage","save-in-local-storage",1733717684),null,new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),null,new cljs.core.Keyword(null,"go-to-location","go-to-location",-1047138405),null,new cljs.core.Keyword("fn","call","fn/call",-519998786),null], null), null);
portfolio.ui.actions.actions_QMARK_ = (function portfolio$ui$actions$actions_QMARK_(x){
return ((cljs.core.sequential_QMARK_(x)) && (((cljs.core.seq(x)) && (cljs.core.every_QMARK_((function (p1__46394_SHARP_){
return ((cljs.core.sequential_QMARK_(p1__46394_SHARP_)) && (cljs.core.contains_QMARK_(portfolio.ui.actions.available_actions,cljs.core.first(p1__46394_SHARP_))));
}),x)))));
});
portfolio.ui.actions.parse_int = (function portfolio$ui$actions$parse_int(s){
var n = parseInt(s,(10));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(n,n)){
return (0);
} else {
return n;
}
});
portfolio.ui.actions.get_action = (function portfolio$ui$actions$get_action(message){
try{var msg = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(message,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
if(cljs.core.truth_(new cljs.core.Keyword(null,"action","action",-811238024).cljs$core$IFn$_invoke$arity$1(msg))){
var action = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"action","action",-811238024).cljs$core$IFn$_invoke$arity$1(msg));
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [action], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),action))?(function (){var vec__46397 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(msg)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46397,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46397,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__46395_SHARP_){
var G__46400 = p1__46395_SHARP_;
if(typeof p1__46395_SHARP_ === 'string'){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(G__46400);
} else {
return G__46400;
}
}),path),v], null);
})():null));
} else {
return null;
}
}catch (e46396){var _e = e46396;
return null;
}});
/**
 * Given a Portfolio `app` instance and some prepared data to render, wrap
 *   collections of actions in a function that executes these actions. Using this
 *   function makes it possible to prepare event handlers as a sequence of action
 *   tuples, and have them seemlessly emitted as actions in the components.
 * 
 *   If you need to access the `.-value` of the event target (e.g. for on-change on
 *   input fields, etc), use `:event.target/value` as a placeholder in your action,
 *   and it will be replaced with the value.
 */
portfolio.ui.actions.actionize_data = (function portfolio$ui$actions$actionize_data(app,data){
return clojure.walk.prewalk((function (x){
if(portfolio.ui.actions.actions_QMARK_(x)){
return (function() { 
var G__46603__delegate = function (e,p__46401){
var vec__46402 = p__46401;
var data__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46402,(0),null);
if(cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177)], null)]),cljs.core.tree_seq(cljs.core.coll_QMARK_,cljs.core.identity,x)))){
e.preventDefault();

e.stopPropagation();
} else {
}

var seq__46405 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177)], null)]),x));
var chunk__46406 = null;
var count__46407 = (0);
var i__46408 = (0);
while(true){
if((i__46408 < count__46407)){
var action = chunk__46406.cljs$core$IIndexed$_nth$arity$2(null, i__46408);
portfolio.ui.actions.execute_action_BANG_(app,clojure.walk.prewalk(((function (seq__46405,chunk__46406,count__46407,i__46408,action,vec__46402,data__$1){
return (function (ax){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","value","event.target/value",857030372),ax)){
var G__46413 = e;
var G__46413__$1 = (((G__46413 == null))?null:G__46413.target);
if((G__46413__$1 == null)){
return null;
} else {
return G__46413__$1.value;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","number-value","event.target/number-value",-362876562),ax)){
var G__46414 = e;
var G__46414__$1 = (((G__46414 == null))?null:G__46414.target);
var G__46414__$2 = (((G__46414__$1 == null))?null:G__46414__$1.value);
if((G__46414__$2 == null)){
return null;
} else {
return portfolio.ui.actions.parse_int(G__46414__$2);
}
} else {
return ax;

}
}
}
});})(seq__46405,chunk__46406,count__46407,i__46408,action,vec__46402,data__$1))
,action));


var G__46610 = seq__46405;
var G__46611 = chunk__46406;
var G__46612 = count__46407;
var G__46613 = (i__46408 + (1));
seq__46405 = G__46610;
chunk__46406 = G__46611;
count__46407 = G__46612;
i__46408 = G__46613;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__46405);
if(temp__5823__auto__){
var seq__46405__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46405__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__46405__$1);
var G__46614 = cljs.core.chunk_rest(seq__46405__$1);
var G__46615 = c__5525__auto__;
var G__46616 = cljs.core.count(c__5525__auto__);
var G__46617 = (0);
seq__46405 = G__46614;
chunk__46406 = G__46615;
count__46407 = G__46616;
i__46408 = G__46617;
continue;
} else {
var action = cljs.core.first(seq__46405__$1);
portfolio.ui.actions.execute_action_BANG_(app,clojure.walk.prewalk(((function (seq__46405,chunk__46406,count__46407,i__46408,action,seq__46405__$1,temp__5823__auto__,vec__46402,data__$1){
return (function (ax){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","value","event.target/value",857030372),ax)){
var G__46415 = e;
var G__46415__$1 = (((G__46415 == null))?null:G__46415.target);
if((G__46415__$1 == null)){
return null;
} else {
return G__46415__$1.value;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","number-value","event.target/number-value",-362876562),ax)){
var G__46416 = e;
var G__46416__$1 = (((G__46416 == null))?null:G__46416.target);
var G__46416__$2 = (((G__46416__$1 == null))?null:G__46416__$1.value);
if((G__46416__$2 == null)){
return null;
} else {
return portfolio.ui.actions.parse_int(G__46416__$2);
}
} else {
return ax;

}
}
}
});})(seq__46405,chunk__46406,count__46407,i__46408,action,seq__46405__$1,temp__5823__auto__,vec__46402,data__$1))
,action));


var G__46619 = cljs.core.next(seq__46405__$1);
var G__46620 = null;
var G__46621 = (0);
var G__46622 = (0);
seq__46405 = G__46619;
chunk__46406 = G__46620;
count__46407 = G__46621;
i__46408 = G__46622;
continue;
}
} else {
return null;
}
}
break;
}
};
var G__46603 = function (e,var_args){
var p__46401 = null;
if (arguments.length > 1) {
var G__46623__i = 0, G__46623__a = new Array(arguments.length -  1);
while (G__46623__i < G__46623__a.length) {G__46623__a[G__46623__i] = arguments[G__46623__i + 1]; ++G__46623__i;}
  p__46401 = new cljs.core.IndexedSeq(G__46623__a,0,null);
} 
return G__46603__delegate.call(this,e,p__46401);};
G__46603.cljs$lang$maxFixedArity = 1;
G__46603.cljs$lang$applyTo = (function (arglist__46624){
var e = cljs.core.first(arglist__46624);
var p__46401 = cljs.core.rest(arglist__46624);
return G__46603__delegate(e,p__46401);
});
G__46603.cljs$core$IFn$_invoke$arity$variadic = G__46603__delegate;
return G__46603;
})()
;
} else {
return x;
}
}),data);
});
portfolio.ui.actions.dispatch = (function portfolio$ui$actions$dispatch(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46625 = arguments.length;
var i__5727__auto___46626 = (0);
while(true){
if((i__5727__auto___46626 < len__5726__auto___46625)){
args__5732__auto__.push((arguments[i__5727__auto___46626]));

var G__46627 = (i__5727__auto___46626 + (1));
i__5727__auto___46626 = G__46627;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic = (function (actions,e,p__46423){
var vec__46424 = p__46423;
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46424,(0),null);
return requestAnimationFrame((function (){
return (actions.cljs$core$IFn$_invoke$arity$2 ? actions.cljs$core$IFn$_invoke$arity$2(e,data) : actions.call(null, e,data));
}));
}));

(portfolio.ui.actions.dispatch.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(portfolio.ui.actions.dispatch.cljs$lang$applyTo = (function (seq46417){
var G__46418 = cljs.core.first(seq46417);
var seq46417__$1 = cljs.core.next(seq46417);
var G__46419 = cljs.core.first(seq46417__$1);
var seq46417__$2 = cljs.core.next(seq46417__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__46418,G__46419,seq46417__$2);
}));


//# sourceMappingURL=portfolio.ui.actions.js.map
