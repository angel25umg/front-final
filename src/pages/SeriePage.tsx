import { useEffect, useState } from 'react';
import { DataGrid, type GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { 
  Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, Box, Alert, Typography 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { type Serie, getSeries, createSerie, updateSerie, deleteSerie } from '../services/serieApi';
import { SerieForm } from '../components/SerieForm'; 

export const SeriePage = () => {
  const [series, setSeries] = useState<Serie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [serieToEdit, setSerieToEdit] = useState<Serie | null>(null);

  const fetchSeries = async () => {
    try {
      setLoading(true);
      const response = await getSeries();
      setSeries(response.data || []);
      setError(null);
    } catch (err) {
      setError('Error al cargar las series.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeries();
  }, []);

  const handleOpenModal = (serie: Serie | null = null) => {
    setSerieToEdit(serie);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setSerieToEdit(null);
  };

  const handleSubmitForm = async (data: Serie) => {
    try {
      if (serieToEdit && serieToEdit.id) {
        await updateSerie(serieToEdit.id, data);
      } else {
        const resp = await createSerie(data);
        console.log('createSerie response:', resp);
      }
      fetchSeries();
      handleCloseModal();
    } catch (err) {
      console.error('Error saving serie:', err);
      // Try to extract useful message from axios error
      const anyErr = err as any;
      const serverMessage = anyErr?.response?.data?.message || anyErr?.message || 'Error al guardar la serie.';
      setError(String(serverMessage));
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta serie?')) {
      try {
        await deleteSerie(id);
        fetchSeries();
      } catch (err) {
        setError('Error al eliminar la serie.');
      }
    }
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'nombre', headerName: 'Nombre', width: 180 },
    { field: 'tipo', headerName: 'Tipo', width: 120 },
    { field: 'categoria', headerName: 'Categoría', width: 140 },
    { field: 'aniolanzamiento', headerName: 'Año', width: 110 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Acciones',
      width: 100,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Editar"
          onClick={() => handleOpenModal(params.row as Serie)}
        />,
        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Eliminar"
          onClick={() => handleDelete(params.row.id as number)}
        />,
      ],
    },
  ];

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <Typography variant="h4" gutterBottom>
        Gestión de Series
      </Typography>

      <Button
        startIcon={<AddIcon />}
        variant="contained"
        onClick={() => handleOpenModal(null)}
        sx={{ mb: 2 }}
      >
        Nueva Serie
      </Button>

      {error && <Alert severity="error">{error}</Alert>}

      <DataGrid
        rows={series}
        columns={columns}
        loading={loading}
        pageSizeOptions={[5, 10, 20]}
      />

      {/* Modal para Crear/Editar */}
      <Dialog open={open} onClose={handleCloseModal} maxWidth="md" fullWidth>
        <DialogTitle>{serieToEdit ? 'Editar Serie' : 'Crear Serie'}</DialogTitle>
        <DialogContent>
          <SerieForm
            onSubmit={handleSubmitForm}
            initialData={serieToEdit}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal}>Cancelar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
