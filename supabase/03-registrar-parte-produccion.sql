-- Registrar el parte y, si hay observaciones, su incidencia asociada
-- dentro de una única transacción. Ejecutar en Supabase > SQL Editor.
-- SECURITY INVOKER hace que las escrituras sigan sujetas a las políticas RLS.
create or replace function public.registrar_parte_produccion(
  p_fecha date,
  p_turno text,
  p_maquina_id bigint,
  p_operario_id bigint,
  p_orden_id bigint,
  p_minutos_disponibles integer,
  p_minutos_parada integer,
  p_piezas_buenas integer,
  p_piezas_defectuosas integer,
  p_observaciones text default null
)
returns void
language plpgsql
security invoker
as $$
begin
  if p_fecha is null then
    raise exception using errcode = '22023', message = 'La fecha es obligatoria.';
  end if;

  if p_turno is null or p_turno not in ('mañana', 'tarde', 'noche') then
    raise exception using errcode = '22023', message = 'El turno seleccionado no es válido.';
  end if;

  if p_minutos_disponibles is null or p_minutos_disponibles < 0
     or p_minutos_parada is null or p_minutos_parada < 0
     or p_piezas_buenas is null or p_piezas_buenas < 0
     or p_piezas_defectuosas is null or p_piezas_defectuosas < 0 then
    raise exception using errcode = '22023', message = 'Los minutos y las cantidades no pueden ser negativos.';
  end if;

  if p_minutos_parada > 450 then
    raise exception using errcode = '22023', message = 'Los minutos de parada no pueden superar 450.';
  end if;

  if p_minutos_parada > p_minutos_disponibles then
    raise exception using errcode = '22023', message = 'Los minutos de parada no pueden superar los minutos disponibles.';
  end if;

  if length(btrim(coalesce(p_observaciones, ''))) > 1000 then
    raise exception using errcode = '22023', message = 'Las observaciones no pueden superar los 1.000 caracteres.';
  end if;

  if p_minutos_parada > 0 and nullif(btrim(p_observaciones), '') is null then
    raise exception using errcode = '22023', message = 'Indica el motivo de la parada cuando registres minutos de parada.';
  end if;

  if not exists (
    select 1
    from public.ordenes_fabricacion
    where id = p_orden_id
      and maquina_id = p_maquina_id
      and estado = 'En curso'
  ) then
    raise exception using errcode = '22023', message = 'La orden no está en curso para la máquina seleccionada.';
  end if;

  if not exists (
    select 1
    from public.operarios
    where id = p_operario_id
      and fecha_baja is null
  ) then
    raise exception using errcode = '22023', message = 'El operario seleccionado no está activo.';
  end if;

  insert into public.partes_produccion (
    fecha,
    turno,
    maquina_id,
    operario_id,
    orden_id,
    minutos_disponibles,
    minutos_parada,
    horas_imputadas,
    piezas_buenas,
    piezas_defectuosas
  )
  values (
    p_fecha,
    p_turno,
    p_maquina_id,
    p_operario_id,
    p_orden_id,
    p_minutos_disponibles,
    p_minutos_parada,
    round((p_minutos_disponibles - p_minutos_parada)::numeric / 60, 2),
    p_piezas_buenas,
    p_piezas_defectuosas
  );

  if nullif(btrim(p_observaciones), '') is not null then
    insert into public.incidencias (
      fecha_hora,
      maquina_id,
      operario_id,
      orden_id,
      turno,
      duracion_min,
      descripcion
    )
    values (
      p_fecha + localtime,
      p_maquina_id,
      p_operario_id,
      p_orden_id,
      p_turno,
      p_minutos_parada,
      btrim(p_observaciones)
    );
  end if;

  return;
end;
$$;

revoke all on function public.registrar_parte_produccion(
  date, text, bigint, bigint, bigint, integer, integer, integer, integer, text
) from public;

grant execute on function public.registrar_parte_produccion(
  date, text, bigint, bigint, bigint, integer, integer, integer, integer, text
) to authenticated;
