goog.provide('portfolio.reagent');
portfolio.reagent._STAR_decorator_STAR_ = null;
portfolio.reagent.set_decorator_BANG_ = (function portfolio$reagent$set_decorator_BANG_(decorator){
return (portfolio.reagent._STAR_decorator_STAR_ = decorator);
});
portfolio.reagent.component_impl = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol("portfolio.adapter","render-component","portfolio.adapter/render-component",-433053335,null),(function (p__44204,el){
var map__44205 = p__44204;
var map__44205__$1 = cljs.core.__destructure_map(map__44205);
var component = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44205__$1,new cljs.core.Keyword(null,"component","component",1555936782));
var temp__5823__auto___44257 = (function (){var G__44207 = el;
if((G__44207 == null)){
return null;
} else {
return G__44207.unmount;
}
})();
if(cljs.core.truth_(temp__5823__auto___44257)){
var f_44258 = temp__5823__auto___44257;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("reagent",el.unmountLib)){
} else {
(f_44258.cljs$core$IFn$_invoke$arity$0 ? f_44258.cljs$core$IFn$_invoke$arity$0() : f_44258.call(null, ));
}
} else {
}

if(cljs.core.truth_(el)){
reagent.dom.render.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var or__5002__auto__ = portfolio.reagent._STAR_decorator_STAR_;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.identity;
}
})(),((cljs.core.fn_QMARK_(component))?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [component], null):component)], null),el);

(el.unmountLib = "reagent");

return (el.unmount = (function (){
reagent.dom.unmount_component_at_node(el);

return (el.unmount = null);
}));
} else {
return console.error("Asked to render Reagent component without an element");
}
})], null);
portfolio.reagent.create_scene = (function portfolio$reagent$create_scene(scene){
return portfolio.adapter.prepare_scene(scene,portfolio.reagent.component_impl);
});
portfolio.data.register_scene_renderer_BANG_((function (x){
var temp__5823__auto__ = ((reagent.impl.template.valid_tag_QMARK_(x))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"component","component",1555936782),x], null):((reagent.impl.template.valid_tag_QMARK_(new cljs.core.Keyword(null,"component","component",1555936782).cljs$core$IFn$_invoke$arity$1(x)))?x:null));
if(cljs.core.truth_(temp__5823__auto__)){
var scene = temp__5823__auto__;
return portfolio.reagent.create_scene(scene);
} else {
return null;
}
}));

//# sourceMappingURL=portfolio.reagent.js.map
