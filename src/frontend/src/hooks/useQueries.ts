import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Toy } from '../backend';

export function useGetAllToys() {
  const { actor, isFetching } = useActor();

  return useQuery<Toy[]>({
    queryKey: ['toys'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllToys();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetToysByCategory(category: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Toy[]>({
    queryKey: ['toys', 'category', category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getToysByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useGetToyById(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Toy | null>({
    queryKey: ['toys', 'detail', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getToyById(id);
      } catch (error) {
        console.error('Error fetching toy:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}
