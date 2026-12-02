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
var len__5726__auto___45823 = arguments.length;
var i__5727__auto___45824 = (0);
while(true){
if((i__5727__auto___45824 < len__5726__auto___45823)){
args__5732__auto__.push((arguments[i__5727__auto___45824]));

var G__45825 = (i__5727__auto___45824 + (1));
i__5727__auto___45824 = G__45825;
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

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (m__$1,p__45591){
var vec__45592 = p__45591;
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45592,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45592,(1),null);
return cljs.core.assoc_in(m__$1,path,v);
}),m,cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),args));
}));

(portfolio.ui.actions.assoc_in_STAR_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.actions.assoc_in_STAR_.cljs$lang$applyTo = (function (seq45579){
var G__45580 = cljs.core.first(seq45579);
var seq45579__$1 = cljs.core.next(seq45579);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45580,seq45579__$1);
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
var len__5726__auto___45826 = arguments.length;
var i__5727__auto___45827 = (0);
while(true){
if((i__5727__auto___45827 < len__5726__auto___45826)){
args__5732__auto__.push((arguments[i__5727__auto___45827]));

var G__45828 = (i__5727__auto___45827 + (1));
i__5727__auto___45827 = G__45828;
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
var vec__45611 = cljs.core.reverse(path);
var seq__45612 = cljs.core.seq(vec__45611);
var first__45613 = cljs.core.first(seq__45612);
var seq__45612__$1 = cljs.core.next(seq__45612);
var k = first__45613;
var ks = seq__45612__$1;
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(m__$1,cljs.core.reverse(ks),cljs.core.dissoc,k);

}
}
}),m,args);
}));

(portfolio.ui.actions.dissoc_in_STAR_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(portfolio.ui.actions.dissoc_in_STAR_.cljs$lang$applyTo = (function (seq45604){
var G__45605 = cljs.core.first(seq45604);
var seq45604__$1 = cljs.core.next(seq45604);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45605,seq45604__$1);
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
portfolio.ui.actions.get_page_title = (function portfolio$ui$actions$get_page_title(state,p__45628){
var map__45630 = p__45628;
var map__45630__$1 = cljs.core.__destructure_map(map__45630);
var selection = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45630__$1,new cljs.core.Keyword(null,"selection","selection",975998651));
var document__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45630__$1,new cljs.core.Keyword(null,"document","document",-1329188687));
var suffix = (cljs.core.truth_(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(state))?[" - ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(state))].join(''):null);
if(cljs.core.truth_(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))){
var G__45634 = new cljs.core.Keyword(null,"kind","kind",-717265803).cljs$core$IFn$_invoke$arity$1(selection);
var G__45634__$1 = (((G__45634 instanceof cljs.core.Keyword))?G__45634.fqn:null);
switch (G__45634__$1) {
case "scene":
return ["Scene: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))),suffix].join('');

break;
case "collection":
return ["Collection: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"title","title",636505583).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"target","target",253001721).cljs$core$IFn$_invoke$arity$1(selection))),suffix].join('');

break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45634__$1)].join('')));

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
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__45636_SHARP_){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,p1__45636_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2(portfolio.ui.scene_browser.get_expanded_path,new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(selection)))], 0));
var document__$1 = (((id == null))?portfolio.ui.document.get_document(portfolio.ui.routes.get_document_id(location)):null);
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),(function (){var G__45641 = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"location","location",1815599388)], null),location,portfolio.ui.layout.get_current_layout_path(),lp], null);
var G__45641__$1 = (((cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,lp) == null))?cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__45641,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [lp,layout], null)):G__45641);
if(cljs.core.seq(expansions)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__45641__$1,expansions);
} else {
return G__45641__$1;
}
})(),new cljs.core.Keyword(null,"fns","fns",1185138786),cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__45666){
var map__45667 = p__45666;
var map__45667__$1 = cljs.core.__destructure_map(map__45667);
var on_unmount = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45667__$1,new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45667__$1,new cljs.core.Keyword(null,"params","params",710516235));
var id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45667__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45667__$1,new cljs.core.Keyword(null,"title","title",636505583));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),(function (){var or__5002__auto__ = id__$1;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return title;
}
})(),on_unmount,params], null);
}),cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"on-unmount","on-unmount",245689269),current_scenes)),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__45668){
var map__45669 = p__45668;
var map__45669__$1 = cljs.core.__destructure_map(map__45669);
var on_mount = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45669__$1,new cljs.core.Keyword(null,"on-mount","on-mount",-1236735840));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45669__$1,new cljs.core.Keyword(null,"params","params",710516235));
var id__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45669__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var title = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45669__$1,new cljs.core.Keyword(null,"title","title",636505583));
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
var G__45679 = arguments.length;
switch (G__45679) {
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
var G__45685 = arguments.length;
switch (G__45685) {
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
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"swap","swap",228675637),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [param,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [k], null),v], null),new cljs.core.Keyword(null,"actions","actions",-812656882),(function (){var G__45686 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"overrides","overrides",1738628867),k], null),v], null)], null);
if(cljs.core.not(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null)))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(G__45686,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ui","ui",-469653645),scene_id,new cljs.core.Keyword(null,"original","original",-445386197),k], null),(function (){var G__45687 = cljs.core.deref(param);
return (k.cljs$core$IFn$_invoke$arity$1 ? k.cljs$core$IFn$_invoke$arity$1(G__45687) : k.call(null, G__45687));
})()], null)], null));
} else {
return G__45686;
}
})()], null);
} else {
return null;
}
}
}));

(portfolio.ui.actions.set_scene_param.cljs$lang$maxFixedArity = 4);

portfolio.ui.actions.search = (function portfolio$ui$actions$search(p__45693,q){
var map__45694 = p__45693;
var map__45694__$1 = cljs.core.__destructure_map(map__45694);
var index = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__45694__$1,new cljs.core.Keyword(null,"index","index",-1531685915));
if(cljs.core.truth_(index)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("search","suggestions","search/suggestions",-1296554258)], null),portfolio.ui.search.protocols.query(index,q)], null)], null);
} else {
return null;
}
});
portfolio.ui.actions.process_action_result_BANG_ = (function portfolio$ui$actions$process_action_result_BANG_(app,res){
var log = (cljs.core.truth_(new cljs.core.Keyword(null,"log?","log?",-366002723).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app)))?cljs.core.println:(function() { 
var G__45844__delegate = function (_args){
return null;
};
var G__45844 = function (var_args){
var _args = null;
if (arguments.length > 0) {
var G__45845__i = 0, G__45845__a = new Array(arguments.length -  0);
while (G__45845__i < G__45845__a.length) {G__45845__a[G__45845__i] = arguments[G__45845__i + 0]; ++G__45845__i;}
  _args = new cljs.core.IndexedSeq(G__45845__a,0,null);
} 
return G__45844__delegate.call(this,_args);};
G__45844.cljs$lang$maxFixedArity = 0;
G__45844.cljs$lang$applyTo = (function (arglist__45846){
var _args = cljs.core.seq(arglist__45846);
return G__45844__delegate(_args);
});
G__45844.cljs$core$IFn$_invoke$arity$variadic = G__45844__delegate;
return G__45844;
})()
);
var seq__45695_45847 = cljs.core.seq(new cljs.core.Keyword(null,"release","release",-1534371381).cljs$core$IFn$_invoke$arity$1(res));
var chunk__45696_45848 = null;
var count__45697_45849 = (0);
var i__45698_45850 = (0);
while(true){
if((i__45698_45850 < count__45697_45849)){
var ref_45851 = chunk__45696_45848.cljs$core$IIndexed$_nth$arity$2(null, i__45698_45850);
var G__45704_45852 = "Stop watching atom";
var G__45705_45853 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_45851], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45704_45852,G__45705_45853) : log.call(null, G__45704_45852,G__45705_45853));

cljs.core.remove_watch(ref_45851,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875));


var G__45855 = seq__45695_45847;
var G__45856 = chunk__45696_45848;
var G__45857 = count__45697_45849;
var G__45858 = (i__45698_45850 + (1));
seq__45695_45847 = G__45855;
chunk__45696_45848 = G__45856;
count__45697_45849 = G__45857;
i__45698_45850 = G__45858;
continue;
} else {
var temp__5823__auto___45859 = cljs.core.seq(seq__45695_45847);
if(temp__5823__auto___45859){
var seq__45695_45860__$1 = temp__5823__auto___45859;
if(cljs.core.chunked_seq_QMARK_(seq__45695_45860__$1)){
var c__5525__auto___45861 = cljs.core.chunk_first(seq__45695_45860__$1);
var G__45862 = cljs.core.chunk_rest(seq__45695_45860__$1);
var G__45863 = c__5525__auto___45861;
var G__45864 = cljs.core.count(c__5525__auto___45861);
var G__45865 = (0);
seq__45695_45847 = G__45862;
chunk__45696_45848 = G__45863;
count__45697_45849 = G__45864;
i__45698_45850 = G__45865;
continue;
} else {
var ref_45866 = cljs.core.first(seq__45695_45860__$1);
var G__45706_45867 = "Stop watching atom";
var G__45707_45868 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_45866], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45706_45867,G__45707_45868) : log.call(null, G__45706_45867,G__45707_45868));

cljs.core.remove_watch(ref_45866,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875));


var G__45869 = cljs.core.next(seq__45695_45860__$1);
var G__45870 = null;
var G__45871 = (0);
var G__45872 = (0);
seq__45695_45847 = G__45869;
chunk__45696_45848 = G__45870;
count__45697_45849 = G__45871;
i__45698_45850 = G__45872;
continue;
}
} else {
}
}
break;
}

var seq__45708_45873 = cljs.core.seq(new cljs.core.Keyword(null,"fns","fns",1185138786).cljs$core$IFn$_invoke$arity$1(res));
var chunk__45709_45874 = null;
var count__45710_45875 = (0);
var i__45711_45876 = (0);
while(true){
if((i__45711_45876 < count__45710_45875)){
var vec__45733_45877 = chunk__45709_45874.cljs$core$IIndexed$_nth$arity$2(null, i__45711_45876);
var seq__45734_45878 = cljs.core.seq(vec__45733_45877);
var first__45735_45879 = cljs.core.first(seq__45734_45878);
var seq__45734_45880__$1 = cljs.core.next(seq__45734_45878);
var k_45881 = first__45735_45879;
var first__45735_45882__$1 = cljs.core.first(seq__45734_45880__$1);
var seq__45734_45883__$2 = cljs.core.next(seq__45734_45880__$1);
var t_45884 = first__45735_45882__$1;
var first__45735_45885__$2 = cljs.core.first(seq__45734_45883__$2);
var seq__45734_45886__$3 = cljs.core.next(seq__45734_45883__$2);
var f_45887 = first__45735_45885__$2;
var args_45888 = seq__45734_45886__$3;
try{var G__45739_45889 = ["Calling ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_45881)," on ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_45884)," with"].join('');
var G__45740_45890 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([args_45888], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45739_45889,G__45740_45890) : log.call(null, G__45739_45889,G__45740_45890));

cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f_45887,args_45888);
}catch (e45736){var e_45892 = e45736;
var G__45737_45893 = app;
var G__45738_45894 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"exception","exception",-335277064),e_45892,new cljs.core.Keyword(null,"cause","cause",231901252),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_45881)," on ",cljs.core.name(t_45884)," threw exception"].join(''),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.seq(args_45888))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"arguments",new cljs.core.Keyword(null,"data","data",-232669377),args_45888], null):null)], null)], null)], null);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(G__45737_45893,G__45738_45894) : portfolio.ui.actions.execute_action_BANG_.call(null, G__45737_45893,G__45738_45894));
}

var G__45896 = seq__45708_45873;
var G__45897 = chunk__45709_45874;
var G__45898 = count__45710_45875;
var G__45899 = (i__45711_45876 + (1));
seq__45708_45873 = G__45896;
chunk__45709_45874 = G__45897;
count__45710_45875 = G__45898;
i__45711_45876 = G__45899;
continue;
} else {
var temp__5823__auto___45900 = cljs.core.seq(seq__45708_45873);
if(temp__5823__auto___45900){
var seq__45708_45901__$1 = temp__5823__auto___45900;
if(cljs.core.chunked_seq_QMARK_(seq__45708_45901__$1)){
var c__5525__auto___45902 = cljs.core.chunk_first(seq__45708_45901__$1);
var G__45903 = cljs.core.chunk_rest(seq__45708_45901__$1);
var G__45904 = c__5525__auto___45902;
var G__45905 = cljs.core.count(c__5525__auto___45902);
var G__45906 = (0);
seq__45708_45873 = G__45903;
chunk__45709_45874 = G__45904;
count__45710_45875 = G__45905;
i__45711_45876 = G__45906;
continue;
} else {
var vec__45741_45907 = cljs.core.first(seq__45708_45901__$1);
var seq__45742_45908 = cljs.core.seq(vec__45741_45907);
var first__45743_45909 = cljs.core.first(seq__45742_45908);
var seq__45742_45910__$1 = cljs.core.next(seq__45742_45908);
var k_45911 = first__45743_45909;
var first__45743_45912__$1 = cljs.core.first(seq__45742_45910__$1);
var seq__45742_45913__$2 = cljs.core.next(seq__45742_45910__$1);
var t_45914 = first__45743_45912__$1;
var first__45743_45915__$2 = cljs.core.first(seq__45742_45913__$2);
var seq__45742_45916__$3 = cljs.core.next(seq__45742_45913__$2);
var f_45917 = first__45743_45915__$2;
var args_45918 = seq__45742_45916__$3;
try{var G__45747_45919 = ["Calling ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_45911)," on ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(t_45914)," with"].join('');
var G__45748_45920 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([args_45918], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45747_45919,G__45748_45920) : log.call(null, G__45747_45919,G__45748_45920));

cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f_45917,args_45918);
}catch (e45744){var e_45921 = e45744;
var G__45745_45922 = app;
var G__45746_45923 = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"error","error",-978969032)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"exception","exception",-335277064),e_45921,new cljs.core.Keyword(null,"cause","cause",231901252),[cljs.core.str.cljs$core$IFn$_invoke$arity$1(k_45911)," on ",cljs.core.name(t_45914)," threw exception"].join(''),new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [((cljs.core.seq(args_45918))?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"label","label",1718410804),"arguments",new cljs.core.Keyword(null,"data","data",-232669377),args_45918], null):null)], null)], null)], null);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(G__45745_45922,G__45746_45923) : portfolio.ui.actions.execute_action_BANG_.call(null, G__45745_45922,G__45746_45923));
}

var G__45924 = cljs.core.next(seq__45708_45901__$1);
var G__45925 = null;
var G__45926 = (0);
var G__45927 = (0);
seq__45708_45873 = G__45924;
chunk__45709_45874 = G__45925;
count__45710_45875 = G__45926;
i__45711_45876 = G__45927;
continue;
}
} else {
}
}
break;
}

var seq__45749_45928 = cljs.core.seq(new cljs.core.Keyword(null,"subscribe","subscribe",416253756).cljs$core$IFn$_invoke$arity$1(res));
var chunk__45750_45929 = null;
var count__45751_45930 = (0);
var i__45752_45931 = (0);
while(true){
if((i__45752_45931 < count__45751_45930)){
var ref_45932 = chunk__45750_45929.cljs$core$IIndexed$_nth$arity$2(null, i__45752_45931);
var G__45757_45933 = "Start watching atom";
var G__45758_45934 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_45932], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45757_45933,G__45758_45934) : log.call(null, G__45757_45933,G__45758_45934));

cljs.core.add_watch(ref_45932,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875),((function (seq__45749_45928,chunk__45750_45929,count__45751_45930,i__45752_45931,ref_45932,log){
return (function (_,___$1,___$2,___$3){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.update,new cljs.core.Keyword(null,"heartbeat","heartbeat",-1141780952),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));
});})(seq__45749_45928,chunk__45750_45929,count__45751_45930,i__45752_45931,ref_45932,log))
);


var G__45935 = seq__45749_45928;
var G__45936 = chunk__45750_45929;
var G__45937 = count__45751_45930;
var G__45938 = (i__45752_45931 + (1));
seq__45749_45928 = G__45935;
chunk__45750_45929 = G__45936;
count__45751_45930 = G__45937;
i__45752_45931 = G__45938;
continue;
} else {
var temp__5823__auto___45939 = cljs.core.seq(seq__45749_45928);
if(temp__5823__auto___45939){
var seq__45749_45940__$1 = temp__5823__auto___45939;
if(cljs.core.chunked_seq_QMARK_(seq__45749_45940__$1)){
var c__5525__auto___45941 = cljs.core.chunk_first(seq__45749_45940__$1);
var G__45942 = cljs.core.chunk_rest(seq__45749_45940__$1);
var G__45943 = c__5525__auto___45941;
var G__45944 = cljs.core.count(c__5525__auto___45941);
var G__45945 = (0);
seq__45749_45928 = G__45942;
chunk__45750_45929 = G__45943;
count__45751_45930 = G__45944;
i__45752_45931 = G__45945;
continue;
} else {
var ref_45947 = cljs.core.first(seq__45749_45940__$1);
var G__45763_45948 = "Start watching atom";
var G__45764_45949 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ref_45947], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45763_45948,G__45764_45949) : log.call(null, G__45763_45948,G__45764_45949));

cljs.core.add_watch(ref_45947,new cljs.core.Keyword("portfolio.ui.actions","portfolio","portfolio.ui.actions/portfolio",-1171773875),((function (seq__45749_45928,chunk__45750_45929,count__45751_45930,i__45752_45931,ref_45947,seq__45749_45940__$1,temp__5823__auto___45939,log){
return (function (_,___$1,___$2,___$3){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.update,new cljs.core.Keyword(null,"heartbeat","heartbeat",-1141780952),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,(0)));
});})(seq__45749_45928,chunk__45750_45929,count__45751_45930,i__45752_45931,ref_45947,seq__45749_45940__$1,temp__5823__auto___45939,log))
);


var G__45951 = cljs.core.next(seq__45749_45940__$1);
var G__45952 = null;
var G__45953 = (0);
var G__45954 = (0);
seq__45749_45928 = G__45951;
chunk__45750_45929 = G__45952;
count__45751_45930 = G__45953;
i__45752_45931 = G__45954;
continue;
}
} else {
}
}
break;
}

var temp__5823__auto___45955 = new cljs.core.Keyword(null,"update-window-location","update-window-location",770004291).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___45955)){
var url_45957 = temp__5823__auto___45955;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(url_45957,portfolio.ui.routes.get_current_url())){
} else {
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2("Updating browser URL to",url_45957) : log.call(null, "Updating browser URL to",url_45957));

history.pushState(false,false,url_45957);
}

requestAnimationFrame((function (){
var temp__5823__auto____$1 = (function (){var G__45765 = location.hash;
var G__45765__$1 = (((G__45765 == null))?null:cljs.core.subs.cljs$core$IFn$_invoke$arity$2(G__45765,(1)));
var G__45765__$2 = (((G__45765__$1 == null))?null:cljs.core.not_empty(G__45765__$1));
if((G__45765__$2 == null)){
return null;
} else {
return document.getElementById(G__45765__$2);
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

var temp__5823__auto___45963 = new cljs.core.Keyword(null,"set-page-title","set-page-title",-1142382407).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___45963)){
var title_45964 = temp__5823__auto___45963;
var G__45766_45965 = ["Set page title to '",cljs.core.str.cljs$core$IFn$_invoke$arity$1(title_45964),"'"].join('');
(log.cljs$core$IFn$_invoke$arity$1 ? log.cljs$core$IFn$_invoke$arity$1(G__45766_45965) : log.call(null, G__45766_45965));

(document.title = title_45964);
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
var G__45767_45966 = ":assoc-in";
var G__45768_45967 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res)], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45767_45966,G__45768_45967) : log.call(null, G__45767_45966,G__45768_45967));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res))){
var G__45769_45968 = ":dissoc-in";
var G__45770_45969 = cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res)], 0));
(log.cljs$core$IFn$_invoke$arity$2 ? log.cljs$core$IFn$_invoke$arity$2(G__45769_45968,G__45770_45969) : log.call(null, G__45769_45968,G__45770_45969));
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(app,(function (state){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.assoc_in_STAR_,cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.dissoc_in_STAR_,state,new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806).cljs$core$IFn$_invoke$arity$1(res)),new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270).cljs$core$IFn$_invoke$arity$1(res));
}));
} else {
}

var seq__45771_45970 = cljs.core.seq(new cljs.core.Keyword(null,"actions","actions",-812656882).cljs$core$IFn$_invoke$arity$1(res));
var chunk__45772_45971 = null;
var count__45773_45972 = (0);
var i__45774_45973 = (0);
while(true){
if((i__45774_45973 < count__45773_45972)){
var action_45974 = chunk__45772_45971.cljs$core$IIndexed$_nth$arity$2(null, i__45774_45973);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(app,action_45974) : portfolio.ui.actions.execute_action_BANG_.call(null, app,action_45974));


var G__45975 = seq__45771_45970;
var G__45976 = chunk__45772_45971;
var G__45977 = count__45773_45972;
var G__45978 = (i__45774_45973 + (1));
seq__45771_45970 = G__45975;
chunk__45772_45971 = G__45976;
count__45773_45972 = G__45977;
i__45774_45973 = G__45978;
continue;
} else {
var temp__5823__auto___45979 = cljs.core.seq(seq__45771_45970);
if(temp__5823__auto___45979){
var seq__45771_45980__$1 = temp__5823__auto___45979;
if(cljs.core.chunked_seq_QMARK_(seq__45771_45980__$1)){
var c__5525__auto___45981 = cljs.core.chunk_first(seq__45771_45980__$1);
var G__45982 = cljs.core.chunk_rest(seq__45771_45980__$1);
var G__45983 = c__5525__auto___45981;
var G__45984 = cljs.core.count(c__5525__auto___45981);
var G__45985 = (0);
seq__45771_45970 = G__45982;
chunk__45772_45971 = G__45983;
count__45773_45972 = G__45984;
i__45774_45973 = G__45985;
continue;
} else {
var action_45986 = cljs.core.first(seq__45771_45980__$1);
(portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2 ? portfolio.ui.actions.execute_action_BANG_.cljs$core$IFn$_invoke$arity$2(app,action_45986) : portfolio.ui.actions.execute_action_BANG_.call(null, app,action_45986));


var G__45987 = cljs.core.next(seq__45771_45980__$1);
var G__45988 = null;
var G__45989 = (0);
var G__45990 = (0);
seq__45771_45970 = G__45987;
chunk__45772_45971 = G__45988;
count__45773_45972 = G__45989;
i__45774_45973 = G__45990;
continue;
}
} else {
}
}
break;
}

var temp__5823__auto___45991 = new cljs.core.Keyword(null,"swap","swap",228675637).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___45991)){
var vec__45777_45992 = temp__5823__auto___45991;
var ref_45993 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45777_45992,(0),null);
var path_45994 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45777_45992,(1),null);
var v_45995 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45777_45992,(2),null);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(ref_45993,cljs.core.assoc_in,path_45994,v_45995);
} else {
}

var temp__5823__auto___45996 = new cljs.core.Keyword(null,"reset","reset",-800929946).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___45996)){
var vec__45780_45998 = temp__5823__auto___45996;
var ref_45999 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45780_45998,(0),null);
var v_46000 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45780_45998,(1),null);
cljs.core.reset_BANG_(ref_45999,v_46000);
} else {
}

var temp__5823__auto___46001 = new cljs.core.Keyword(null,"load-css-files","load-css-files",-1144872475).cljs$core$IFn$_invoke$arity$1(res);
if(cljs.core.truth_(temp__5823__auto___46001)){
var paths_46002 = temp__5823__auto___46001;
portfolio.ui.css.load_css_files(paths_46002);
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

portfolio.ui.actions.process_action_result_BANG_(app,(function (){var G__45783 = cljs.core.first(action);
var G__45783__$1 = (((G__45783 instanceof cljs.core.Keyword))?G__45783.fqn:null);
switch (G__45783__$1) {
case "assoc-in":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),cljs.core.rest(action)], null);

break;
case "dissoc-in":
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),cljs.core.rest(action)], null);

break;
case "fn/call":
var vec__45784 = cljs.core.rest(action);
var seq__45785 = cljs.core.seq(vec__45784);
var first__45786 = cljs.core.first(seq__45785);
var seq__45785__$1 = cljs.core.next(seq__45785);
var fn = first__45786;
var args = seq__45785__$1;
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(fn,args);

break;
case "go-to-location":
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(portfolio.ui.actions.go_to_location,cljs.core.deref(app),cljs.core.rest(action));

break;
case "go-to-current-location":
return portfolio.ui.actions.go_to_location(cljs.core.deref(app),portfolio.ui.routes.get_current_location());

break;
case "set-css-files":
var vec__45787 = cljs.core.rest(action);
var paths = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45787,(0),null);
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
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__45783__$1)].join('')));

}
})());

return app;
});
portfolio.ui.actions.available_actions = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 10, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177),null,new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),null,new cljs.core.Keyword(null,"remove-scene-param","remove-scene-param",-1304315187),null,new cljs.core.Keyword(null,"search","search",1564939822),null,new cljs.core.Keyword(null,"go-to-current-location","go-to-current-location",1620881583),null,new cljs.core.Keyword(null,"set-scene-param","set-scene-param",234226032),null,new cljs.core.Keyword(null,"save-in-local-storage","save-in-local-storage",1733717684),null,new cljs.core.Keyword(null,"dissoc-in","dissoc-in",-1889884806),null,new cljs.core.Keyword(null,"go-to-location","go-to-location",-1047138405),null,new cljs.core.Keyword("fn","call","fn/call",-519998786),null], null), null);
portfolio.ui.actions.actions_QMARK_ = (function portfolio$ui$actions$actions_QMARK_(x){
return ((cljs.core.sequential_QMARK_(x)) && (((cljs.core.seq(x)) && (cljs.core.every_QMARK_((function (p1__45790_SHARP_){
return ((cljs.core.sequential_QMARK_(p1__45790_SHARP_)) && (cljs.core.contains_QMARK_(portfolio.ui.actions.available_actions,cljs.core.first(p1__45790_SHARP_))));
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
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [action], null),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"assoc-in","assoc-in",-1754117270),action))?(function (){var vec__45793 = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(JSON.parse(new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(msg)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),true], 0));
var path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45793,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45793,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__45791_SHARP_){
var G__45796 = p1__45791_SHARP_;
if(typeof p1__45791_SHARP_ === 'string'){
return cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(G__45796);
} else {
return G__45796;
}
}),path),v], null);
})():null));
} else {
return null;
}
}catch (e45792){var _e = e45792;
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
var G__46007__delegate = function (e,p__45799){
var vec__45800 = p__45799;
var data__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45800,(0),null);
if(cljs.core.seq(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177)], null)]),cljs.core.tree_seq(cljs.core.coll_QMARK_,cljs.core.identity,x)))){
e.preventDefault();

e.stopPropagation();
} else {
}

var seq__45803 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentHashSet.createAsIfByAssoc([new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("event","prevent-default","event/prevent-default",767971177)], null)]),x));
var chunk__45804 = null;
var count__45805 = (0);
var i__45806 = (0);
while(true){
if((i__45806 < count__45805)){
var action = chunk__45804.cljs$core$IIndexed$_nth$arity$2(null, i__45806);
portfolio.ui.actions.execute_action_BANG_(app,clojure.walk.prewalk(((function (seq__45803,chunk__45804,count__45805,i__45806,action,vec__45800,data__$1){
return (function (ax){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","value","event.target/value",857030372),ax)){
var G__45811 = e;
var G__45811__$1 = (((G__45811 == null))?null:G__45811.target);
if((G__45811__$1 == null)){
return null;
} else {
return G__45811__$1.value;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","number-value","event.target/number-value",-362876562),ax)){
var G__45812 = e;
var G__45812__$1 = (((G__45812 == null))?null:G__45812.target);
var G__45812__$2 = (((G__45812__$1 == null))?null:G__45812__$1.value);
if((G__45812__$2 == null)){
return null;
} else {
return portfolio.ui.actions.parse_int(G__45812__$2);
}
} else {
return ax;

}
}
}
});})(seq__45803,chunk__45804,count__45805,i__45806,action,vec__45800,data__$1))
,action));


var G__46008 = seq__45803;
var G__46009 = chunk__45804;
var G__46010 = count__45805;
var G__46011 = (i__45806 + (1));
seq__45803 = G__46008;
chunk__45804 = G__46009;
count__45805 = G__46010;
i__45806 = G__46011;
continue;
} else {
var temp__5823__auto__ = cljs.core.seq(seq__45803);
if(temp__5823__auto__){
var seq__45803__$1 = temp__5823__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__45803__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__45803__$1);
var G__46012 = cljs.core.chunk_rest(seq__45803__$1);
var G__46013 = c__5525__auto__;
var G__46014 = cljs.core.count(c__5525__auto__);
var G__46015 = (0);
seq__45803 = G__46012;
chunk__45804 = G__46013;
count__45805 = G__46014;
i__45806 = G__46015;
continue;
} else {
var action = cljs.core.first(seq__45803__$1);
portfolio.ui.actions.execute_action_BANG_(app,clojure.walk.prewalk(((function (seq__45803,chunk__45804,count__45805,i__45806,action,seq__45803__$1,temp__5823__auto__,vec__45800,data__$1){
return (function (ax){
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax))){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(data__$1,ax);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","value","event.target/value",857030372),ax)){
var G__45814 = e;
var G__45814__$1 = (((G__45814 == null))?null:G__45814.target);
if((G__45814__$1 == null)){
return null;
} else {
return G__45814__$1.value;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("event.target","number-value","event.target/number-value",-362876562),ax)){
var G__45815 = e;
var G__45815__$1 = (((G__45815 == null))?null:G__45815.target);
var G__45815__$2 = (((G__45815__$1 == null))?null:G__45815__$1.value);
if((G__45815__$2 == null)){
return null;
} else {
return portfolio.ui.actions.parse_int(G__45815__$2);
}
} else {
return ax;

}
}
}
});})(seq__45803,chunk__45804,count__45805,i__45806,action,seq__45803__$1,temp__5823__auto__,vec__45800,data__$1))
,action));


var G__46016 = cljs.core.next(seq__45803__$1);
var G__46017 = null;
var G__46018 = (0);
var G__46019 = (0);
seq__45803 = G__46016;
chunk__45804 = G__46017;
count__45805 = G__46018;
i__45806 = G__46019;
continue;
}
} else {
return null;
}
}
break;
}
};
var G__46007 = function (e,var_args){
var p__45799 = null;
if (arguments.length > 1) {
var G__46020__i = 0, G__46020__a = new Array(arguments.length -  1);
while (G__46020__i < G__46020__a.length) {G__46020__a[G__46020__i] = arguments[G__46020__i + 1]; ++G__46020__i;}
  p__45799 = new cljs.core.IndexedSeq(G__46020__a,0,null);
} 
return G__46007__delegate.call(this,e,p__45799);};
G__46007.cljs$lang$maxFixedArity = 1;
G__46007.cljs$lang$applyTo = (function (arglist__46021){
var e = cljs.core.first(arglist__46021);
var p__45799 = cljs.core.rest(arglist__46021);
return G__46007__delegate(e,p__45799);
});
G__46007.cljs$core$IFn$_invoke$arity$variadic = G__46007__delegate;
return G__46007;
})()
;
} else {
return x;
}
}),data);
});
portfolio.ui.actions.dispatch = (function portfolio$ui$actions$dispatch(var_args){
var args__5732__auto__ = [];
var len__5726__auto___46022 = arguments.length;
var i__5727__auto___46023 = (0);
while(true){
if((i__5727__auto___46023 < len__5726__auto___46022)){
args__5732__auto__.push((arguments[i__5727__auto___46023]));

var G__46024 = (i__5727__auto___46023 + (1));
i__5727__auto___46023 = G__46024;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(portfolio.ui.actions.dispatch.cljs$core$IFn$_invoke$arity$variadic = (function (actions,e,p__45819){
var vec__45820 = p__45819;
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45820,(0),null);
return requestAnimationFrame((function (){
return (actions.cljs$core$IFn$_invoke$arity$2 ? actions.cljs$core$IFn$_invoke$arity$2(e,data) : actions.call(null, e,data));
}));
}));

(portfolio.ui.actions.dispatch.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(portfolio.ui.actions.dispatch.cljs$lang$applyTo = (function (seq45816){
var G__45817 = cljs.core.first(seq45816);
var seq45816__$1 = cljs.core.next(seq45816);
var G__45818 = cljs.core.first(seq45816__$1);
var seq45816__$2 = cljs.core.next(seq45816__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45817,G__45818,seq45816__$2);
}));


//# sourceMappingURL=portfolio.ui.actions.js.map
