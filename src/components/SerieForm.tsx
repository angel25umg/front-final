import { TextField, Button, Box } from '@mui/material';
import { useForm, type SubmitHandler, Controller } from 'react-hook-form';
import type { Serie } from '../services/serieApi';

const defaultValues: Serie = {
  nombre: '',
  sinopsis: '',
  actores: '',
  duracion: undefined,
  tipo: '',
  categoria: '',
  aniolanzamiento: undefined,
  director: '',
};

interface SerieFormProps {
  onSubmit: SubmitHandler<Serie>;
  initialData?: Serie | null;
}

export const SerieForm = ({ onSubmit, initialData }: SerieFormProps) => {
  const { control, handleSubmit } = useForm<Serie>({
    defaultValues: initialData || defaultValues,
    values: initialData || defaultValues,
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: 600, pt: 1 }}
    >
      <Controller
        name="nombre"
        control={control}
        rules={{ required: 'El nombre es requerido' }}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            label="Nombre"
            variant="outlined"
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="sinopsis"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Sinopsis" variant="outlined" multiline rows={3} />
        )}
      />

      <Controller
        name="actores"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Actores" variant="outlined" />
        )}
      />

      <Controller
        name="duracion"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Duración (min)" variant="outlined" type="number" />
        )}
      />

      <Controller
        name="tipo"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Tipo" variant="outlined" />
        )}
      />

      <Controller
        name="categoria"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Categoría" variant="outlined" />
        )}
      />

      <Controller
        name="aniolanzamiento"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Año de lanzamiento" variant="outlined" type="number" />
        )}
      />

      <Controller
        name="director"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Director" variant="outlined" />
        )}
      />

      <Button type="submit" variant="contained" color="primary">
        Guardar
      </Button>
    </Box>
  );
};
