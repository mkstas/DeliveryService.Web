import { DishModal } from '@/screens/store-dish';
import { HomeScreen } from '@/screens/store-home';

export default async function DishPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <>
      <div className='container mx-auto px-2'>
        <HomeScreen />
      </div>
      <DishModal dishId={id} closeBehavior='push' />
    </>
  );
}
