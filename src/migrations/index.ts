import * as migration_20261111_124825_initial from './20261111_124825_initial';
import * as migration_20261201_124816_gallery from './20261201_124816_gallery';

export const migrations = [
  {
    up: migration_20261111_124825_initial.up,
    down: migration_20261111_124825_initial.down,
    name: '20261111_124825_initial',
  },
  {
    up: migration_20261201_124816_gallery.up,
    down: migration_20261201_124816_gallery.down,
    name: '20261201_124816_gallery'
  },
];
