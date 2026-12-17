/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: Threading

   Demonstrates a scoped cancellable worker.

   PUBLIC:
   - main(): int — starts and stops the worker.

   PRIVATE:
   - run(std::stop_token stopToken): void — waits for cancellation.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


// ########## STANDARD
#include <condition_variable>
#include <exception>
#include <mutex>
#include <stop_token>
#include <thread>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


namespace
{

   /**
    * Waits until cancellation is requested.
    * @param stopToken Cooperative cancellation token.
    */
   void run(std::stop_token stopToken)
   {

      std::mutex mutex;
      std::condition_variable_any condition;
      std::unique_lock lock(mutex);

      condition.wait(lock, stopToken, [] { return false; });

   }

}


/**
 * Starts a scoped worker and requests cancellation.
 * @return Process exit status.
 */
int main()
{

   std::jthread worker([](std::stop_token stopToken) noexcept
   {

      try
      {
         run(stopToken);
      }
      catch (...)
      {
         std::terminate();
      }

   });
   worker.request_stop();

   return 0;

}
