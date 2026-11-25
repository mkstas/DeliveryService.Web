import { DishModal } from '@/screens/store-dish';

export default async function InterceptedDishPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <DishModal dishId={id} closeBehavior='back' />;
}
