import * as migration_20261111_124825_initial from './20261111_124825_initial';
import * as migration_20261201_124816_gallery from './20261201_124816_gallery';
import * as migration_20261201_133037_leadership_groups from './20261201_133037_leadership_groups';
import * as migration_20261201_135640_home_ad_2 from './20261201_135640_home_ad_2';
import * as migration_20261206_185114_reporter_applications from './20261206_185114_reporter_applications';
import * as migration_20261206_194136_media_og_size from './20261206_194136_media_og_size';
import * as migration_20261208_222535_posts_also_in from './20261208_222535_posts_also_in';

export const migrations = [
  {
    up: migration_20261111_124825_initial.up,
    down: migration_20261111_124825_initial.down,
    name: '20261111_124825_initial',
  },
  {
    up: migration_20261201_124816_gallery.up,
    down: migration_20261201_124816_gallery.down,
    name: '20261201_124816_gallery',
  },
  {
    up: migration_20261201_133037_leadership_groups.up,
    down: migration_20261201_133037_leadership_groups.down,
    name: '20261201_133037_leadership_groups',
  },
  {
    up: migration_20261201_135640_home_ad_2.up,
    down: migration_20261201_135640_home_ad_2.down,
    name: '20261201_135640_home_ad_2',
  },
  {
    up: migration_20261206_185114_reporter_applications.up,
    down: migration_20261206_185114_reporter_applications.down,
    name: '20261206_185114_reporter_applications',
  },
  {
    up: migration_20261206_194136_media_og_size.up,
    down: migration_20261206_194136_media_og_size.down,
    name: '20261206_194136_media_og_size',
  },
  {
    up: migration_20261208_222535_posts_also_in.up,
    down: migration_20261208_222535_posts_also_in.down,
    name: '20261208_222535_posts_also_in'
  },
];
