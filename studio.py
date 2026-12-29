# blender -b -t 6 --python studio.py -- /path/to/models
import bpy,sys,math,os
from pathlib import Path
from mathutils import Vector
out=Path(sys.argv[-1]).resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.render.fps=24
sc.unit_settings.system='METRIC'
sc.unit_settings.length_unit='MILLIMETERS'
sc.frame_start=0;sc.frame_end=240
for name,caption in [('MateStudio','01 · Mate / 逐件母版'),('Ascend','02 · Ascend / 独立展品')]:
 coll=bpy.data.collections.new(caption);sc.collection.children.link(coll)
 before=set(bpy.data.objects)
 bpy.ops.import_scene.gltf(filepath=str(out/(name+'.glb')),merge_vertices=False)
 imported=set(bpy.data.objects)-before
 for o in imported:
  for c in list(o.users_collection):c.objects.unlink(o)
  coll.objects.link(o)
  o.hide_select=False
  if o.type=='EMPTY':
   o.empty_display_type='PLAIN_AXES';o.empty_display_size=.33
  elif o.type=='MESH':o.select_set(False)
 root=next(o for o in imported if o.parent is None)
 if name=='Ascend':
  root.location.x=.78
  root.rotation_euler.x=-.22;root.rotation_euler.z=.46
 else:
  root.name="HARMONIA_MateStudio"
 print('Imported',name,len(imported),root.name)
bpy.ops.object.select_all(action='DESELECT')
def aim(a,pos,at=(0,0,0)):
 a.location=pos
 a.rotation_euler=(Vector(at)-a.location).to_track_quat('-Z','Y').to_euler()
sc.world=bpy.data.worlds.new('Soft grey')
sc.world.use_nodes=True
sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.42,.42,.45,1)
sc.world.node_tree.nodes['Background'].inputs[1].default_value=.56
for i,(pos,dims,w,col) in enumerate([((-.2,-.18,.24),(.12,.34),1.55,(1,.904,.846)),((.27,-.13,.12),(.07,.33),1.6,(1,.96,.95)),((.11,.13,.21),(.24,.23),2,(.875,.95,1)),((-.14,-.24,-.15),(.26,.07),.64,(.85,.9,1))]):
 bpy.ops.object.light_add(type='AREA');o=bpy.context.object
 o.name='Softbox '+str(i+1)
 aim(o,pos);o.data.shape='RECTANGLE';o.data.size,o.data.size_y=dims;o.data.energy=w;o.data.color=col
bpy.ops.object.camera_add();cam=sc.camera=bpy.context.object
cam.name='Studio • Explode';cam.data.type='ORTHO';cam.data.clip_start=.003
for t,pos,roll in [(0,(.385,-.544,.13),-.302),(78,(.645,-.432,-.098),.129),(166,(.645,-.432,-.098),.129),(240,(.385,-.544,.13),-.302)]:
 aim(cam,pos)
 cam.rotation_euler.rotate_axis('Z',-roll)
 cam.keyframe_insert(data_path='location',frame=t)
 cam.keyframe_insert(data_path='rotation_euler',frame=t)
bpy.ops.object.camera_add()
sp=bpy.context.object;sp.name='Ascend detail';sp.data.type='ORTHO';sp.data.clip_start=.003;sp.data.ortho_scale=.19
aim(sp,(.95,-.255,.14),(.762,0,0))
sc.camera=cam
for frame,w in [(0,.344),(92,.502),(147,.502),(240,.344)]:
 cam.data.ortho_scale=w;cam.data.keyframe_insert(data_path='ortho_scale',frame=frame)
for n,t in [('合体',0),('星环',24),('展开',100),('回装',140),('归位',240)]:sc.timeline_markers.new(n,frame=t)
sc.render.engine='CYCLES';sc.cycles.samples=20;sc.cycles.use_denoising=True;sc.render.resolution_x=1920;sc.render.resolution_y=1140;sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.view_settings.view_transform='AgX'
sc.frame_set(0)
for area in bpy.context.screen.areas:
 if area.type=='VIEW_3D':
  area.spaces.active.region_3d.view_distance=.35
  area.spaces.active.clip_start=.001
  area.spaces.active.overlay.show_extras=False
  area.spaces.active.region_3d.view_perspective='CAMERA'
  area.spaces.active.shading.color_type='MATERIAL'
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Harmonia.blend'),compress=True)
for i in [0,120,240]:
 sc.frame_set(i);bpy.context.view_layer.update()
 print('Crown',i,tuple(round(x,3) for x in bpy.data.objects['Crown'].matrix_world.translation))
print('studio complete',len(bpy.data.objects),len(bpy.data.images))
